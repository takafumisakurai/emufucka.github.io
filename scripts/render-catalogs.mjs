#!/usr/bin/env node
// Rebuild the HTML inside the catalog markers only. No client JS or network needed.
import { access, readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { musicPages, rebirth, yuzu } from "./music-pages.mjs";

const root = new URL("../", import.meta.url);
const readJSON = async name => JSON.parse(await readFile(new URL("data/" + name, root), "utf8"));

const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));
const hasRole = (release, role) => (release.roles || []).includes(role);
const roleLabels = {
  Main: "Primary artist",
  TrackAppearance: "Track appearance",
  Appearance: "Appearance",
  UnofficialRelease: "Unofficial release",
  Producer: "Production",
  Remix: "Remix",
  Featuring: "Featured artist"
};
const displayRole = (role) => roleLabels[role] || String(role || "").replace(/([a-z])([A-Z])/g, "$1 $2");
const displayYearRange = (value) => String(value || "—").replace(/^(\d{4})-(\d{4})$/, "$1–$2");
const displayDate = (value) => {
  const text = String(value ?? "");
  const match = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return text;
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12) return match[1];
  if (day < 1 || day > 31) return months[month - 1] + " " + match[1];
  return day + " " + months[month - 1] + " " + match[1];
};
// Keep source titles and remix names intact. Normalize only the bylines and roles.
const displayArtist = (value) => String(value ?? "")
  .replace(/^Various$/, "Various Artists")
  .replace(/\bEmufucka\b/gi, "EMUFUCKA")
  .replace(/\bVaperror\b/gi, "VAPERROR")
  .replace(/^EMUFUCKA X /, "EMUFUCKA × ")
  .replace(/^EMUFUCKA With /, "EMUFUCKA with ");
const displayCredit = (value) => displayArtist(value)
  .replace(/^EMUFUCKA \/ Producer$/, "Produced by EMUFUCKA")
  .replace(/^EMUFUCKA \/ Remix$/, "Remixed by EMUFUCKA")
  .replace(/^EMUFUCKA \/ Featuring$/, "Featuring EMUFUCKA");
const displayLabel = (value) => String(value ?? "")
  .replace(/^Not On Label \(Emufucka Self-released\)$/, "Self-released by EMUFUCKA")
  .replace(/^Not On Label$/, "No label");
const releaseKey = (entry) => [entry.type, entry.release_id || entry.id].join(":");
const hasFormat = (release, pattern) => pattern.test(String(release.format || "").toLowerCase());
const countBy = (items, key) => items.reduce((counts, item) => {
  const label = key(item);
  counts[label] = (counts[label] || 0) + 1;
  return counts;
}, {});
const classifyMain = (release) => {
  if (hasFormat(release, /\balbum\b/)) return "Albums";
  if ((hasFormat(release, /\b(ep|single)\b/) || /(^|,\s*)(7"|12")/.test(String(release.format || ""))) && !hasFormat(release, /\bcomp\b/)) return "Singles & EPs";
  return "Other releases";
};
const classifyAppearance = (release) => hasFormat(release, /\bminialbum\b/) && !hasFormat(release, /\bcomp\b/) ? "Albums" : "Compilations";
const creditRole = (credit) => {
  const role = String(credit || "").split("/").pop().trim();
  if (/producer/i.test(role)) return "Producer";
  if (/remix/i.test(role)) return "Remix";
  if (/featuring/i.test(role)) return "Featuring";
  return role || "Credit";
};
const groupCredits = (credits, role, groupLabel, section, prefix) => {
  const byRelease = new Map();
  credits.filter((entry) => entry.role === role).forEach((entry) => {
    const key = releaseKey(entry);
    if (!byRelease.has(key)) byRelease.set(key, { ...entry, tracks: [], group_label: groupLabel, section });
    byRelease.get(key).tracks.push(...entry.tracks);
  });
  return [...byRelease.values()].map((entry, index) => ({ ...entry, code: prefix + String(index + 1).padStart(2, "0") }));
};
const normalizeData = (data) => {
  const releases = (data.releases || []).map((release) => {
    let taxonomy_group = "credits";
    let taxonomy_section = "Other";
    if (hasRole(release, "UnofficialRelease")) {
      taxonomy_group = "unofficial";
    } else if (hasRole(release, "Main")) {
      taxonomy_group = "releases";
      taxonomy_section = classifyMain(release);
    } else if (hasRole(release, "TrackAppearance")) {
      taxonomy_group = "appearances";
      taxonomy_section = classifyAppearance(release);
    }
    return { ...release, taxonomy_group, taxonomy_section };
  });
  const trackCredits = releases.flatMap((release) => (release.tracks || []).flatMap((track) => (track.credits || []).map((credit) => ({
    ...release,
    role: creditRole(credit),
    credit,
    tracks: [track]
  }))));
  const producerRows = trackCredits.filter((entry) => entry.role === "Producer").map((entry, index) => ({
    ...entry, code: "CR-P" + String(index + 1).padStart(2, "0"), group_label: "Production", section: "Producer"
  }));
  const releasesWithProducerTracks = new Set(producerRows.map(releaseKey));
  const standaloneProducerRows = releases.filter((release) => hasRole(release, "Producer") && !releasesWithProducerTracks.has(releaseKey(release))).map((release, index) => ({
    ...release,
    code: "CR-P" + String(producerRows.length + index + 1).padStart(2, "0"),
    role: "Producer",
    credit: "EMUFUCKA / Producer",
    group_label: "Production",
    section: "Producer",
    tracks: []
  }));
  const credit_entries = [
    ...producerRows,
    ...standaloneProducerRows,
    ...groupCredits(trackCredits, "Remix", "Remixes", "Remix", "CR-R"),
    ...groupCredits(trackCredits, "Featuring", "Features", "Featuring", "CR-F")
  ];
  const main = releases.filter((release) => hasRole(release, "Main"));
  const appearances = releases.filter((release) => hasRole(release, "TrackAppearance"));
  const unofficial = releases.filter((release) => hasRole(release, "UnofficialRelease"));
  const releaseSections = countBy(main, (release) => release.taxonomy_section);
  const appearanceSections = countBy(appearances, (release) => release.taxonomy_section);
  const creditSections = countBy(credit_entries, (entry) => entry.group_label + "|" + entry.section);
  return {
    ...data,
    releases,
    credit_entries,
    category_counts: { releases: main.length, appearances: appearances.length, unofficial: unofficial.length, credits: credit_entries.length },
    taxonomy: [
      { key: "releases", label: "Releases", count: main.length, children: ["Albums", "Singles & EPs", "Other releases"].map((label) => ({ label, count: releaseSections[label] || 0 })) },
      { key: "appearances", label: "Appearances", count: appearances.length, children: ["Albums", "Compilations"].map((label) => ({ label, count: appearanceSections[label] || 0 })) },
      { key: "unofficial", label: "Unofficial releases", count: unofficial.length, children: [{ label: "Other", count: unofficial.length }] },
      { key: "credits", label: "Credits", count: credit_entries.length, children: [
        { label: "Production", section: "Producer", count: creditSections["Production|Producer"] || 0 },
        { label: "Remixes", section: "Remix", count: creditSections["Remixes|Remix"] || 0 },
        { label: "Features", section: "Featuring", count: creditSections["Features|Featuring"] || 0 }
      ] }
    ]
  };
};
const renderTracks = (tracks, fullList) => tracks && tracks.length ? '<details class="release-track-details"><summary>' + (fullList ? 'Track list' : 'Selected tracks') + '</summary><ol class="track-list">' + tracks.map((track) =>
  '<li><span class="track-position">' + escapeHtml(track.position || " ") + '</span><span class="track-body"><strong>' + escapeHtml(track.title) + '</strong>' +
  (track.artist ? '<span class="track-artist">' + escapeHtml(displayArtist(track.artist)) + '</span>' : '') +
  ((track.credits || []).length ? '<span class="track-credit">' + escapeHtml(track.credits.map(displayCredit).join(", ")) + '</span>' : '') +
  '</span>' + (track.duration ? '<span class="track-duration">' + escapeHtml(track.duration) + '</span>' : '') + '</li>'
).join('') + '</ol></details>' : '';
const mergeCodes = (codes) => {
  const unique = [...new Set(codes.filter(Boolean))];
  const parsed = unique.map((code) => String(code).match(/^(.*?)(\d+)$/));
  if (unique.length > 1 && parsed.every(Boolean) && parsed.every((match) => match[1] === parsed[0][1])) {
    const width = parsed[0][2].length;
    const numbers = parsed.map((match) => Number(match[2])).sort((a, b) => a - b);
    return parsed[0][1] + String(numbers[0]).padStart(width, "0") + "-" + String(numbers[numbers.length - 1]).padStart(width, "0");
  }
  return unique.join(" / ");
};
const mergeTracks = (tracks) => {
  const seen = new Set();
  return tracks.filter((track) => {
    const key = [track.position, track.title, track.artist, track.duration].join("|");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};
const mergeCreditEntries = (entries) => {
  const byRelease = new Map();
  entries.forEach((entry) => {
    const key = [entry.group_label, entry.section, releaseKey(entry), displayCredit(entry.credit).trim().toLowerCase()].join("|");
    if (!byRelease.has(key)) {
      byRelease.set(key, { ...entry, codes: [], credit_count: 0, tracks: [] });
    }
    const merged = byRelease.get(key);
    merged.codes.push(entry.code);
    merged.credit_count += 1;
    merged.tracks.push(...(entry.tracks || []));
  });
  return [...byRelease.values()].map((entry) => ({
    ...entry,
    code: mergeCodes(entry.codes),
    tracks: mergeTracks(entry.tracks)
  }));
};
const metaRows = (rows) => rows.filter((row) => row[1]).map(([label, value]) => '<div><dt>' + escapeHtml(label) + '</dt><dd>' + escapeHtml(value) + '</dd></div>').join('');

const taxonomyCard = (item) => '<article class="release-taxonomy-card"><header><h3>' + escapeHtml(item.label) + '</h3><strong>' +
  escapeHtml(item.count) + '</strong></header><ol>' + (item.children || []).map((child) =>
    '<li><span>' + escapeHtml(child.label) + '</span><strong>' + escapeHtml(child.count) + '</strong></li>'
  ).join('') + '</ol></article>';
const subShelf = (title, items, renderer, totalCount) => {
  const countLabel = totalCount && totalCount !== items.length ? items.length + " releases / " + totalCount + " credits" : String(items.length);
  return items.length ? '<div class="release-subheading"><span>' + escapeHtml(title) + '</span><strong>' + escapeHtml(countLabel) + '</strong></div><div class="release-grid">' + '\n' + items.map(renderer).join('\n') + '\n' + '</div>' : '';
};
const shelf = (title, count, body) => body ? '<section class="release-shelf"><header class="release-shelf-heading"><h3>' + escapeHtml(title) + '</h3><span>' + count + '</span></header>' + body + '</section>' : '';
const releaseSub = (data, group, section) => subShelf(section, data.releases.filter((release) => release.taxonomy_group === group && release.taxonomy_section === section), releaseCard);
const creditSub = (data, groupLabel, section) => {
  const entries = data.credit_entries.filter((entry) => entry.group_label === groupLabel && entry.section === section);
  return subShelf(groupLabel, mergeCreditEntries(entries), creditCard, entries.length);
};

const groups = [
  ["Articles", "Articles"],
  ["News / Events", "News & events"],
  ["Radio", "Radio broadcasts"],
  ["References", "Related links"],
  ["Profiles", "Release & event listings"],
  ["Unlinked", "Mentions without links"]
];
const sortByMediaWeight = (a, b) => b.rows.length - a.rows.length || a.media.localeCompare(b.media, "en", { sensitivity: "base" });
const groupByMedia = (items) => {
  const mediaMap = new Map();
  items.forEach((row) => {
    const media = row[1];
    if (!mediaMap.has(media)) mediaMap.set(media, []);
    mediaMap.get(media).push(row);
  });
  return Array.from(mediaMap, ([media, mediaRows]) => ({
    media,
    rows: mediaRows,
    countries: Array.from(new Set(mediaRows.map((row) => row[2]).filter(Boolean)))
  })).sort(sortByMediaWeight);
};
const renderIndexChip = ({ media, rows }) =>
  '<div class="press-media-chip"><span>' + escapeHtml(media) + '</span><strong>' + rows.length + '</strong></div>';
const renderEntry = ([, , country, title, url]) =>
  url
    ? '<li><span class="press-entry-country">' + escapeHtml(country) + '</span><a href="' +
      escapeHtml(url) + '" target="_blank" rel="noopener">' + escapeHtml(title) + '</a></li>'
    : '<li class="press-unlinked"><span class="press-entry-country">' + escapeHtml(country) + '</span><span class="press-entry-title">' + escapeHtml(title) + '</span></li>';
const renderCluster = ({ media, rows, countries }) => {
  const labelsByGroup = {
    Articles: ["article", "articles"],
    Radio: ["broadcast", "broadcasts"],
    References: ["link", "links"],
    Profiles: ["listing", "listings"],
    Unlinked: ["mention", "mentions"]
  };
  const labels = labelsByGroup[rows[0][0]] || ["item", "items"];
  const countLabel = rows.length === 1 ? labels[0] : labels[1];
  const meta = escapeHtml(countries.join(" / ")) + ' · ' + rows.length + ' ' + countLabel;
  const header = '<header class="press-media-heading"><h4>' + escapeHtml(media) + '</h4><span>' + meta + '</span></header>';
  if (rows.every((row) => !row[4] && !row[3])) return '<article class="press-media-cluster press-media-cluster-lost">' + header + '</article>';
  return '<article class="press-media-cluster">' + header + '<ol class="press-ledger">' + rows.map(renderEntry).join('') + '</ol></article>';
};

const details = new Map(musicPages.filter(page => page.id).map(page => ["release:" + page.id, page]));
function externalLink(url, text) {
  if (!/^https?:\/\//i.test(url)) throw new Error("Invalid link " + url);
  return `<a class="release-link" href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(text)}</a>`;
}

function renderCard(record, isCredit = false) {
  const id = record.release_id || record.id;
  const page = details.get(releaseKey(record));
  const anchor = !isCredit && id === 5627365 ? ' id="various-assets"' : '';
  const title = escapeHtml(page?.title ?? record.title);
  const artwork = record.cover
    ? `<img src="${escapeHtml(record.cover)}" alt="${title} cover artwork" loading="lazy" decoding="async">`
    : `<div class="release-art-placeholder"><span>${escapeHtml(record.code)}</span><span>Artwork unavailable</span></div>`;
  const header = page ? `<a href="/discography/${page.slug}/">${title}</a>` : title;
  const roles = isCredit ? [displayRole(record.role)] : (record.roles || []).map(displayRole);
  const released = displayDate(record.released || record.year);
  const isRebirth = page?.slug === "rebirth";
  const officialDate = page?.structured.datePublished;
  const dates = officialDate && officialDate !== record.released
    ? [[isRebirth ? "Digital release" : "Label date", displayDate(officialDate)], ["Discogs date", released]]
    : [["Released", released]];
  const label = displayLabel(record.label);
  const metadata = isCredit
    ? [["Credit", displayCredit(record.credit)], ["Tracks credited", record.credit_count > 1 ? record.credit_count : ""], ["Label", label]]
    : [["Label", label], ["Format", record.format]];
  const tuneCore = isRebirth ? externalLink(rebirth.url, "Listen on TuneCore") : "";
  return `<article class="release-card${isCredit ? " release-card-credit" : ""}"${anchor}>
  <figure class="release-art">${artwork}</figure>
  <div class="release-card-body">
    <header>
      <div class="release-code"><span>${escapeHtml(record.code)}</span><span>${escapeHtml(record.year || "—")}</span></div>
      <h3>${header}</h3><p>${escapeHtml(displayArtist(record.artist))}</p>
    </header>
    <div class="role-list">${roles.map(role => `<span>${escapeHtml(role)}</span>`).join("")}</div>
    <dl class="release-meta">${metaRows([...dates, ...metadata])}</dl>
    ${renderTracks(record.tracks, !isCredit && !hasRole(record, "TrackAppearance"))}
    ${tuneCore}${externalLink(record.discogs_url, "Open on Discogs")}
  </div>
</article>`;
}
const releaseCard = record => renderCard(record);
const creditCard = record => renderCard(record, true);

function summaryList(labels, values) {
  return labels.map((name, i) => `<div><dt>${escapeHtml(name)}</dt><dd>${escapeHtml(values[i])}</dd></div>`).join("\n");
}

// The archive stays in its original Discogs form, so a data refresh can never
// erase credits or release dates confirmed on the artist and label pages.
export function renderDiscography(raw, images = {}) {
  const releases = raw.releases.map(record => {
    const page = details.get(releaseKey(record));
    const titles = page?.tracks;
    if (titles && titles.length !== record.tracks.length) {
      throw new Error(`Please check track order for ${record.title} after the Discogs update`);
    }
    return {
      ...record,
      label: page?.structured.albumRelease.recordLabel.name ?? [...new Set((record.label || "").split(", "))].join(", "),
      cover: images[record.id]?.local_url,
      tracks: record.tracks?.map((track, i) => {
        if (titles) return { ...track, title: titles[i] };
        // On Mad-Hop Vol. 6 the archive appends the running time to the title.
        if (record.id === 4586039 && track.title === "Pleiades 03:42" && !track.duration) {
          return { ...track, title: "Pleiades", duration: "03:42" };
        }
        return track;
      })
    };
  });
  const data = normalizeData({ ...raw, releases });
  const counts = data.category_counts;
  const summary = [counts.releases, counts.appearances, counts.unofficial, counts.credits, displayYearRange(data.year_range)];
  const sections = [
    shelf("Releases", counts.releases, releaseSub(data, "releases", "Albums") + releaseSub(data, "releases", "Singles & EPs") + releaseSub(data, "releases", "Other releases")),
    shelf("Appearances", counts.appearances, releaseSub(data, "appearances", "Albums") + releaseSub(data, "appearances", "Compilations")),
    shelf("Unofficial releases", counts.unofficial, releaseSub(data, "unofficial", "Other")),
    shelf("Credits", counts.credits, creditSub(data, "Production", "Producer") + creditSub(data, "Remixes", "Remix") + creditSub(data, "Features", "Featuring"))
  ].join("\n");
  const html = `<div class="release-board">
  <dl class="release-summary" aria-label="Discography summary" id="release-summary">
    ${summaryList(["Releases", "Appearances", "Unofficial releases", "Credits", "Years"], summary)}
  </dl>
  <div class="release-source-panel" id="release-source">
    <span>Discography data from Discogs · ${releases.length} entries</span>
    <a href="${escapeHtml(data.artist_url)}" target="_blank" rel="noopener">View EMUFUCKA on Discogs</a>
    <time datetime="${escapeHtml(data.generated_label)}">Updated ${escapeHtml(displayDate(data.generated_label))}</time>
  </div>
  <div class="release-taxonomy" aria-label="Discography categories" id="release-taxonomy">
    ${data.taxonomy.map(taxonomyCard).join("\n")}
  </div>
  <div class="release-sections" aria-label="Releases and credits" id="release-sections">
    ${sections}
  </div>
  <article class="release-supplement" id="yuzu-remix">
    <header>
      <div class="release-code">Additional remix</div>
      <h3><a href="/discography/yuzu-remix/">Yuzu · <span lang="ja">ゆず「${escapeHtml(yuzu.name)}」</span></a></h3>
    </header>
    <p>${escapeHtml(yuzu.album)} · Track ${escapeHtml(yuzu.position)} · ${escapeHtml(yuzu.catalog)} · ${displayDate(yuzu.date)}</p>
    <div>${externalLink(yuzu.url, "Yuzu discography")} ${externalLink(yuzu.credit, "Remix credit")}</div>
  </article>
</div>`;
  return { html, summary, sections };
}

export function renderPress(rows) {
  const seen = new Set();
  const uniqueRows = rows.filter(([key, , , , url]) => {
    if (!groups.some(([group]) => group === key)) throw new Error("Unknown press group " + key);
    if (!url) return key === "Unlinked";
    if (!/^https?:\/\//i.test(url)) throw new Error("Invalid press URL " + url);
    if (seen.has(url)) return false;
    seen.add(url);
    return true;
  });
  const repeatedMedia = groupByMedia(uniqueRows).filter(cluster => cluster.rows.length > 1);
  const categories = groups.map(([key, label]) => ({ label, items: uniqueRows.filter(row => row[0] === key) }));
  const summary = categories.map(({ items }) => items.length);
  const sections = categories.map(({ label, items }) => `<section class="press-ledger-section">
  <header class="press-ledger-heading"><h3>${escapeHtml(label)}</h3><span>${items.length}</span></header>
  ${groupByMedia(items).map(renderCluster).join("\n")}
</section>`).join("\n");
  const html = `<div class="press-board">
  <dl class="press-summary" aria-label="Press coverage summary" id="press-summary">
    ${summaryList(categories.map(group => group.label), summary)}
  </dl>
  <div id="press-media-index" aria-label="Sources with multiple entries">
    <section class="press-media-index">
      <header class="press-media-index-heading"><span>Outlets with multiple entries</span><strong>${repeatedMedia.length}</strong></header>
      <div class="press-media-index-list">${repeatedMedia.map(renderIndexChip).join("\n")}</div>
    </section>
  </div>
  <div id="press-ledger" aria-label="Press coverage grouped by category">
    ${sections}
  </div>
</div>`;
  return { html, summary, sections };
}

async function savePage(path, rendered) {
  const url = new URL(path + "/index.html", root);
  const original = await readFile(url, "utf8");
  const start = "<!-- catalog:begin -->";
  const end = "<!-- catalog:end -->";
  if (original.split(start).length !== 2 || original.split(end).length !== 2 || original.indexOf(start) >= original.indexOf(end)) {
    throw new Error("Missing or repeated catalog markers in " + path);
  }
  const block = rendered.html.replace(/^/gm, "      ").replace(/[ \t]+$/gm, "");
  let updated = original.slice(0, original.indexOf(start) + start.length) + "\n" + block + "\n      " + original.slice(original.indexOf(end));
  if (path === "discography") {
    updated = updated.replace(/(<strong id="release-year-range">)[^<]*/, (_, tag) => tag + escapeHtml(rendered.summary[4]));
  }
  if (original !== updated) await writeFile(url, updated);
  console.log(path + ": " + rendered.summary.join(" / "));
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const [archive, artwork, press] = await Promise.all(["discogs-releases.slim.json", "discogs-artwork.json", "press.json"].map(readJSON));
  for (const [id, image] of Object.entries(artwork.images)) {
    if (image.local_url !== "/data/covers/" + id + ".jpg" || !/^\d+$/.test(id)) throw new Error("Invalid cover for " + id);
    await access(new URL("." + image.local_url, root));
  }
  const catalog = renderDiscography(archive, artwork.images);
  const coverage = renderPress(press);
  await savePage("discography", catalog);
  await savePage("press", coverage);
}
