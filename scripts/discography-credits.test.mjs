import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { musicPages } from "./music-pages.mjs";
import { renderDiscography as render, renderPress } from "./render-catalogs.mjs";

const archive = (releases) => ({ releases, release_count: releases.length, year_range: "2010-2025" });
const producerRelease = (overrides = {}) => ({
  id: 1, type: "release", roles: ["Producer"], artist: "Artist", title: "Producer record", year: 2010,
  discogs_url: "https://www.discogs.com/release/1", tracks: [], ...overrides
});
const track = (position, credit = "Emufucka / Producer") => ({ position, title: `Track ${position}`, credits: [credit] });

// The live regression: one album was counted once per track, then again as an empty album credit.
test("current archive renders one album card with both credited tracks", async () => {
  const data = JSON.parse(await readFile(new URL("../data/discogs-releases.slim.json", import.meta.url), "utf8"));
  const { sections, summary } = await render(data);
  assert.deepEqual(summary.slice(0, 4), [17, 10, 1, 8]);
  assert.equal((sections.match(/<h3>◎≠-<\/h3>/g) || []).length, 1);
  assert.ok(sections.includes("あまりに或蜂的な。"));
  assert.ok(sections.includes("元少年ライカ"));
  assert.ok(sections.includes("2 releases / 4 credits"));
  assert.equal((sections.match(/class="release-card(?: release-card-credit)?"/g) || []).length, 34);
});

test("artist capitalization does not split a production card or discard tracks", async () => {
  const { sections, summary } = await render(archive([
    producerRelease({ tracks: [track("1"), track("2", "EMUFUCKA / Producer")] })
  ]));
  assert.equal(summary[3], 2);
  assert.equal((sections.match(/class="release-card release-card-credit"/g) || []).length, 1);
  assert.ok(sections.includes("Track 1"));
  assert.ok(sections.includes("Track 2"));
});

test("album-only producer credits survive, including appearances and colliding master IDs", async () => {
  const { sections, summary } = await render(archive([
    producerRelease({ type: "master", title: "Master with tracks", tracks: [track("1")] }),
    producerRelease({ title: "Release without tracks" }),
    producerRelease({ id: 2, title: "Appearance without tracks", roles: ["Producer", "TrackAppearance"] })
  ]));
  assert.equal(summary[3], 3);
  assert.equal((sections.match(/class="release-card release-card-credit"/g) || []).length, 3);
  assert.ok(sections.includes("Release without tracks"));
  assert.ok(sections.includes("Appearance without tracks"));
});

const localFile = path => readFile(new URL("../" + path, import.meta.url), "utf8");
const localJSON = async path => JSON.parse(await localFile("data/" + path));

// Test the actual static output, including the absence of runtime-only catalogs.
async function checkStaticPage(path, html) {
  const page = await localFile(path + "/index.html");
  const region = page.match(/<!-- catalog:begin -->\s*([\s\S]*?)\s*<!-- catalog:end -->/);
  assert.ok(region, path + " needs generated content");
  assert.ok(region[1].replace(/^ {6}/gm, "") === html.trim(),
    "Please rebuild " + path + " with node scripts/render-catalogs.mjs");
  assert.doesNotMatch(page, /Loading (?:discography|releases)|data:image\/[^;]+;base64|\.innerHTML\s*=/);
}

test("published HTML contains the full track list, artwork paths and additional remix", async () => {
  const data = await localJSON("discogs-releases.slim.json");
  const { images } = await localJSON("discogs-artwork.json");
  const { html } = render(data, images);
  await checkStaticPage("discography", html);
  const covers = new Set([...html.matchAll(/<img src="(\/data\/covers\/\d+\.jpg)"/g)].map(m => m[1]));
  assert.equal(covers.size, data.release_count);
  assert.match(html, /Discography data from Discogs · 31 entries/);
  assert.match(html, /Digital release<\/dt><dd>20 January 2025/);
  assert.match(html, /Discogs date<\/dt><dd>25 January 2025/);
  for (const name of ["VesperTown", "Deech", "VAPERROR", "Rottheo"]) assert.ok(html.includes("feat. " + name));
  assert.match(html, /href="\/discography\/yuzu-remix\/"/);
  assert.ok(html.includes("ワンダフルワールド (Emufucka Remix)"));
  assert.ok(html.includes("SNJC-38901"));
  assert.equal((html.match(/id="various-assets"/g) || []).length, 1);
  for (const { slug } of musicPages) {
    assert.ok(html.includes(`<h3><a href="/discography/${slug}/">`), "Missing release link: " + slug);
  }
  assert.match(html, /Label date<\/dt><dd>1 March 2011/);
  assert.doesNotMatch(html, /Rub-A-Duck, Rub-A-Duck/);
});

test("press archive renders every category and deduplicates publications by URL", async () => {
  const rows = await localJSON("press.json");
  const { html, summary } = renderPress(rows);
  await checkStaticPage("press", html);
  assert.deepEqual(summary, [27, 26, 4, 21, 6, 9]);
  assert.equal((html.match(/<a href=/g) || []).length, 84);
  assert.equal(renderPress([...rows, rows[0]]).html, html);
  assert.ok(html.includes("Back to school for two Tokyo DJs"));
  assert.ok(html.includes("WIRED.jp"));
  assert.ok(html.includes("BBC Radio 1Xtra"));
});
