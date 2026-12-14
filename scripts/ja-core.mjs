// The Japanese edition shares the English source markup, media URLs and catalogue.
// Navigation outside <main> and the /ja/ link prefix are added by the site builder.
export const jaMeta = {
  '/': {
    title: 'EMUFUCKA 公式サイト｜東京のビートメイカー・音楽プロデューサー',
    description: '東京を拠点に活動するビートメイカー、EMUFUCKA。アルバム『Rebirth』やゆずのリミックスをはじめ、Sónar、SXSWでのライブ音源、映像、インタビューを紹介。'
  },
  '/profile/': {
    title: 'EMUFUCKAのプロフィール｜音楽活動と海外での共演',
    description: 'EMUFUCKAの音楽と活動歴。2013年のRed Bull Music Academyニューヨーク参加、国内外のアーティストとの共演、代表作とリミックスを紹介。'
  },
  '/photos/': {
    title: 'EMUFUCKAのライブ・スタジオ写真｜バルセロナ、東京、ニューヨーク',
    description: 'Sónar Barcelona 2014のステージ、東京でのDJセット、Red Bull Music Academyニューヨークのスタジオで撮影したEMUFUCKAの写真8点。'
  },
  '/highlights/': {
    title: 'EMUFUCKAの主な活動｜Sónar、SXSW、ULTRA JAPAN、RBMA',
    description: 'EMUFUCKAの活動から、海外フェスへの出演やSoulectionの東京公演、DazedとAllSaintsが手がけた「Castle」の映像など6つのトピックを関連資料とともに紹介。'
  },
  '/press/': {
    title: 'EMUFUCKAのメディア掲載・放送歴｜インタビューと特集記事',
    description: 'EMUFUCKAに関するThe Japan Times、WIRED.jp、Dazedなどの記事やインタビュー、ラジオ放送、国内外のイベント情報を媒体別に掲載。'
  },
  '/video/': {
    title: 'EMUFUCKAの映像｜ライブ、DJセット、「Castle」MV',
    description: 'YouTube Space TokyoでのDJセット、Soulection Japan Tour、2.5Dのライブ映像と、DazedとAllSaintsが制作した「Castle」のミュージックビデオを視聴できます。'
  },
  '/audio/': {
    title: 'EMUFUCKAのライブ音源とDJミックス｜SXSW、Sónar、The Do-Over',
    description: 'EMUFUCKAが米国のSXSWとThe Do-Over、スペインのSónarで披露したライブセットと、Weather Fremdcast 2のDJミックスを聴く。'
  },
  '/discography/': {
    title: 'EMUFUCKAのディスコグラフィー｜アルバム・EP・リミックス',
    description: 'EMUFUCKAの『Rebirth』『Xosmos』『Retrace』などの作品、ゆず「ワンダフルワールド」のリミックス、参加曲の一覧。収録曲やリリース日、レーベルも掲載。'
  },
  '/live/': {
    title: 'EMUFUCKAのライブ・出演歴｜国内外の公演記録 2012–2019',
    description: '東京のクラブからバルセロナのSónar、米国のSXSWまで、EMUFUCKAが出演した公演やフェスティバルの日程、会場、共演者を年ごとに紹介。'
  }
};

const sections = {
  Home: 'ホーム', Profile: 'プロフィール', Photos: '写真', Highlights: '活動歴',
  Press: 'メディア', Video: '映像', Audio: '音源', Discography: '作品一覧', Live: '公演記録'
};

const common = {
  ...sections,
  'Section navigation': '前後のページ',
  'Tokyo': '東京',
  'Years': '期間',
  'Sound': '音楽性',
  'Academy': '参加歴',
  'Live Set': 'ライブセット',
  'SXSW / Sónar / Ultra Japan': 'SXSW / Sónar / ULTRA JAPAN'
};

const translations = {
  '/': {
    'Artist highlights': 'アーティスト紹介',
    'Artist / Producer': 'ビートメイカー',
    'Tokyo / Future Beats': '東京 / Future Beats',
    'Future beats / bass / live electronics': 'フューチャービーツ / ベースミュージック / ライブ演奏',
    'Artist facts': '主な活動',
    'Base': '拠点',
    'Stages': '主な出演',
    'SXSW / Sónar / Ultra Japan / The Do-Over': 'SXSW / Sónar / ULTRA JAPAN / The Do-Over',
    'Featured links': 'プロフィール・音源・作品一覧',
    'Explore': '一覧',
    'Explore EMUFUCKA': 'EMUFUCKAを知る',
    'Sound. Image. Movement.': '音と映像の記録',
    'A Tokyo signal, tuned in New York.': '東京での音楽活動と、ニューヨークでの出会い。',
    'Barcelona live. Tokyo blue. New York in session.': 'バルセロナのステージから、ニューヨークのスタジオまで。',
    '8 frames': '写真8点',
    'Academy doors. Festival lights. Press echoes.': 'Sónar、SXSW、ULTRA JAPANに出演。',
    '6 moments': '主な活動6件',
    'In print. On air. On record.': 'The Japan Times、WIRED.jpの記事やラジオ放送の記録。',
    'Selected coverage': '記事・インタビュー',
    'Live sets in motion. Castle on screen.': 'ライブ映像と「Castle」のミュージックビデオ。',
    '4 videos': '映像4本',
    'Sets. Mixes. Frequencies.': 'SXSWやThe Do-Overでのライブセットを聴く。',
    '4 recordings': '音源4本',
    'Releases. Remixes. Credits.': '『Rebirth』から、ゆずのリミックスまで。',
    'Releases &amp; credits': 'リリース・参加作品',
    'Cities. Stages. Years in motion.': '東京のクラブ、海外フェスの会場や共演者。',
    'Selected live dates': '主な出演日程'
  },
  '/profile/': {
    'Tokyo-based artist and producer working across future beats and bass.': '東京を拠点に活動するビートメイカー、音楽プロデューサー。',
    'Artist profile details': 'アーティスト情報',
    'Based': '拠点',
    'Future beats / bass / melodic electronics': 'フューチャービーツ / ベースミュージック / エレクトロニカ',
    'Work': '活動',
    'Releases / remixes / collaborations / live performance': '楽曲制作 / リミックス / 共同制作 / ライブ'
  },
  '/photos/': {
    'On stage and in the studio.': 'ライブとスタジオでのセッションを記録した写真。',
    'Photo collection details': '撮影情報',
    'Selected': '点数',
    '8 photographs': '8点',
    'Scenes': '場面',
    'Live / studio': 'ライブ / スタジオ',
    'Cities': '撮影地',
    'Barcelona / Tokyo / New York': 'バルセロナ / 東京 / ニューヨーク',
    'Performance and studio photography': 'ライブ・スタジオ写真',
    'EMUFUCKA performing near a Red Bull On Air sign at Sónar 2014': 'Sónar 2014で「Red Bull On Air」のサインを背に演奏するEMUFUCKA',
    'EMUFUCKA performing in blue light at Red Bull Music Academy Tokyo 2014': 'Red Bull Music Academy Tokyo 2014で青い照明を浴びて演奏するEMUFUCKA',
    'Multiple exposure image of EMUFUCKA performing in purple stage light': '紫の照明の中で演奏するEMUFUCKAを多重露光で捉えた写真',
    'EMUFUCKA performing behind equipment in stage smoke': 'スモークに包まれたステージで機材を操作するEMUFUCKA',
    'EMUFUCKA performing at an outdoor Red Bull Music Academy radio stage in New York': 'ニューヨークのRed Bull Music Academy Radioの野外ステージに立つEMUFUCKA',
    'EMUFUCKA speaking with a microphone during Red Bull Music Academy New York 2013': '2013年のRed Bull Music Academyニューヨークでマイクを手に話すEMUFUCKA',
    'EMUFUCKA working at a studio workstation during Red Bull Music Academy New York 2013': '2013年のRed Bull Music Academyニューヨークのスタジオで制作するEMUFUCKA',
    'EMUFUCKA sitting on the studio floor with a laptop during Red Bull Music Academy New York 2013': '2013年のRed Bull Music Academyニューヨークでスタジオの床に座り、ノートパソコンを使うEMUFUCKA',
    'Location / Fira Montju&iuml;c, Barcelona, Spain': '撮影地 / Fira Montjuïc（スペイン・バルセロナ）',
    'Festival / S&oacute;nar Barcelona 2014 — S&oacute;narD&ocirc;me': 'フェス / Sónar Barcelona 2014 — SónarDôme',
    'Photo / Credit pending': '撮影者確認中',
    'Location / YouTube Space Tokyo, Tokyo, Japan': '撮影地 / YouTube Space Tokyo（東京）',
    'Studio / YouTube Space Tokyo — Red Bull Music Academy Tokyo 2014': 'スタジオ / YouTube Space Tokyo — Red Bull Music Academy Tokyo 2014',
    'Location / Beekman Beer Garden Beach Club, New York, USA': '撮影地 / Beekman Beer Garden Beach Club（米国・ニューヨーク）',
    'Event / The Do-Over — Red Bull Music Academy New York 2013': '公演 / The Do-Over — Red Bull Music Academy New York 2013',
    'Location / Monahan Express Company Building, Manhattan, New York, USA': '撮影地 / Monahan Express Company Building（米国・ニューヨーク、マンハッタン）',
    'Room / First-floor Lecture Hall — Red Bull Music Academy New York 2013': '1階講義室 / Red Bull Music Academy New York 2013',
    'Studio / Red Bull Music Academy New York 2013 — Seventh-floor Bedroom Studios': '7階 Bedroom Studios / Red Bull Music Academy New York 2013'
  },
  '/highlights/': {
    'Key moments on stage, in session, and on screen.': 'フェスへの出演、共同制作、映像作品を、当時の記事や公式記録とともに振り返る。',
    'Career highlights': '主な活動',
    'Selected': '主な活動',
    '6 highlights': '6件',
    'Festivals': 'フェス',
    'Projects': '企画',
    'Ultra Japan 2014': 'ULTRA JAPAN 2014',
    'iFLYER Event': 'iFLYER 公演情報',
    'iFLYER Artists': 'iFLYER 出演者',
    'iFLYER Phase 3': 'iFLYER 第3弾発表',
    'iFLYER Timetable': 'iFLYER タイムテーブル',
    'Live at SónarDôme 2014': 'SónarDôme 2014でのライブ',
    '&ldquo;Castle&rdquo; / New Music Cities: Tokyo — Dazed &times; AllSaints': '「Castle」 / New Music Cities: Tokyo — Dazed × AllSaints',
    'Soulection Tour Tokyo': 'Soulectionツアー 東京公演',
    'RBMA Alumni': 'RBMA 卒業生一覧'
  },
  '/press/': {
    'Press, radio, and selected features.': '国内外のインタビューや特集記事、ラジオ放送を媒体別に紹介。',
    'Press overview': '掲載情報',
    'Coverage': '媒体',
    'Press / radio / events': '雑誌・ウェブ / ラジオ / イベント',
    'Selection': '内容',
    'Articles and broadcasts': '掲載記事・放送記録',
    'Links': 'リンク先',
    'Original publications': '掲載元のサイト',
    'Press coverage summary': '掲載件数',
    'Articles': '記事',
    'News / Events': 'ニュース・公演',
    'Radio / Broadcast': 'ラジオ・放送',
    'Related Sources': '関連資料',
    'Listings': '掲載情報',
    'Unlinked Mentions': 'リンクなし',
    'Publications featuring EMUFUCKA more than once': 'EMUFUCKAの掲載が複数ある媒体',
    'Recurring Outlets': '複数回掲載した媒体',
    'Press coverage grouped by category': '種類別の掲載記録'
  },
  '/video/': {
    'Live performances and the &ldquo;Castle&rdquo; music video.': '東京でのDJセットやライブ映像、楽曲「Castle」のミュージックビデオ。',
    'Video overview': '映像の概要',
    'Focus': '内容',
    'Live performances': 'ライブ・DJ・MV',
    'Videos': '本数',
    'Formats': '種類',
    'DJ set / live set / music video': 'DJセット / ライブセット / ミュージックビデオ',
    'EMUFUCKA live performances and the “Castle” music video': 'EMUFUCKAのライブ映像と「Castle」のミュージックビデオ',
    'DJ Set': 'DJセット',
    'Music Video': 'ミュージックビデオ',
    'EMUFUCKA Live from YouTube Space Tokyo — RBMA Tokyo 2014': 'EMUFUCKAのDJセット — YouTube Space Tokyo（RBMA Tokyo 2014）',
    'EMUFUCKA Live — Soulection Japan Tour 2014': 'EMUFUCKA ライブ — Soulection Japan Tour 2014',
    'EMUFUCKA Live at 2.5D — Full Set, 2012': 'EMUFUCKA ライブ — 2.5D（2012年、フルセット）',
    'EMUFUCKA — &ldquo;Castle&rdquo; (produced by Dazed &amp; Confused and AllSaints)': 'EMUFUCKA「Castle」（制作 Dazed &amp; Confused × AllSaints）'
  },
  '/audio/': {
    'Live sets and DJ mixes.': '米国とスペインでのライブ音源3本とDJミックス1本。',
    'Audio overview': '音源の概要',
    'Collection': '内容',
    'Live sets and mixes': 'ライブセット / DJミックス',
    'Recordings': '本数',
    'EMUFUCKA live sets and DJ mixes': 'EMUFUCKAのライブセットとDJミックス',
    'DJ Mix': 'DJミックス',
    'Live at SXSW Music Festival — 19 March 2016': 'SXSW Music Festivalでのライブ（2016年3月19日）',
    'S&oacute;nar Sessions 2014 — RBMA Radio, Barcelona': 'Sónar Sessions 2014 — RBMA Radio（バルセロナ）',
    'Live at The Do-Over — Red Bull Music Academy New York 2013': 'The Do-Overでのライブ — Red Bull Music Academy New York 2013',
    'Weather Fremdcast 2 — EMUFUCKA Mix, 2012': 'Weather Fremdcast 2 — EMUFUCKAのDJミックス（2012年）'
  },
  '/discography/': {
    'Releases. Remixes. Collaborations.': 'アルバム、EP、シングルに加え、リミックスや他のアーティストとの共同制作を収録。',
    'Discography details': 'ディスコグラフィー概要',
    'Includes': '収録範囲',
    'Releases / remixes / appearances': 'リリース / リミックス / 参加作品',
    'Production / remix / featuring': 'プロデュース / リミックス / 客演',
    'Discography summary': '作品と参加クレジットの件数',
    'Releases': 'リリース',
    'Appearances': '参加作品',
    'Unofficial releases': '非公式作品',
    'Credits': 'クレジット',
    'Discography data from Discogs': 'Discogsの掲載情報',
    'View EMUFUCKA on Discogs': 'DiscogsでEMUFUCKAを見る',
    'Discography categories': '作品の種類',
    'Releases and credits': '作品一覧と参加クレジット',
    'Albums': 'アルバム',
    'Singles &amp; EPs': 'シングル・EP',
    'Other releases': 'その他のリリース',
    'Compilations': 'コンピレーション',
    'Other': 'その他',
    'Production': 'プロデュース',
    'Remixes': 'リミックス',
    'Features': '客演',
    'Release': '本人名義',
    'Track appearance': '楽曲収録',
    'Appearance': '参加',
    'Unofficial release': '非公式作品',
    'Remix': 'リミックス',
    'Featuring': '客演',
    'Track list': '収録曲',
    'Artwork unavailable': '画像なし',
    'Released': 'リリース日',
    'Label': 'レーベル',
    'Format': '形式',
    'Credit': 'クレジット',
    'Tracks credited': '参加曲数',
    'Open on Discogs': 'Discogsで見る',
    'Digital release': '配信開始日',
    'Label date': 'レーベル記載日',
    'Discogs date': 'Discogsの記載日',
    'Listen on TuneCore': 'TuneCoreで聴く',
    'Additional remix': 'その他のリミックス',
    'Yuzu': 'ゆず',
    'Yuzu discography': 'ゆずのディスコグラフィー',
    'Remix credit': 'リミックスのクレジット'
  },
  '/live/': {
    'Tokyo clubs. International stages.': '東京のクラブから海外のフェスまで。複数日にわたるイベントでは、開催期間を記載しています。',
    'Live details': '公演記録の概要',
    'Appearances': '出演',
    'Clubs / festivals / academy sessions': 'クラブ / フェス / アカデミー',
    'Selected live dates by year': '主な出演日程（年別）',
    'Japan': '日本', 'United States': '米国', 'Spain': 'スペイン', 'Russia': 'ロシア',
    'France': 'フランス', 'Netherlands': 'オランダ', 'Belgium': 'ベルギー', 'South Korea': '韓国',
    'Live in Barcelona': 'バルセロナ公演',
    'Live in Paris': 'パリ公演',
    'Live in Madrid': 'マドリード公演',
    'Live in Amsterdam': 'アムステルダム公演',
    'Live in Antwerp': 'アントワープ公演',
    'Live in Breda': 'ブレダ公演',
    'Live in Shibuya': '渋谷公演',
    'Live in Seoul': 'ソウル公演',
    'Live in Fukuoka': '福岡公演',
    'Toho Cinemas Roppongi Hills': 'TOHOシネマズ 六本木ヒルズ',
    'Ebisu Liquid Room': '恵比寿 LIQUIDROOM'
  }
};

const venues = {
  'PACIFICO YOKOHAMA &middot; Yokohama, Japan': 'パシフィコ横浜（神奈川・横浜）',
  'Austin, Texas, USA': '米国・テキサス州オースティン',
  'Denton, Texas, USA': '米国・テキサス州デントン',
  'Vladivostok, Russia': 'ロシア・ウラジオストク',
  'Barcelona, Spain': 'スペイン・バルセロナ',
  'Paris, France': 'フランス・パリ',
  'Madrid, Spain': 'スペイン・マドリード',
  'Anthea, Antibes, France': 'Anthéa（フランス・アンティーブ）',
  'Amsterdam, Netherlands': 'オランダ・アムステルダム',
  'Antwerp, Belgium': 'ベルギー・アントワープ',
  'Breda, Netherlands': 'オランダ・ブレダ',
  'Oostende, Belgium': 'ベルギー・オーステンデ',
  'Odaiba Ultra Park, Tokyo, Japan': 'TOKYO ODAIBA ULTRA PARK（東京・お台場）',
  'Hilvarenbeek, Netherlands': 'オランダ・ヒルファーレンベーク',
  'Nakano, Tokyo, Japan': '東京・中野',
  'Shibuya, Tokyo, Japan': '東京・渋谷',
  'Fira Montju&iuml;c, Barcelona, Spain': 'Fira Montjuïc（スペイン・バルセロナ）',
  'Seoul, South Korea': '韓国・ソウル',
  'Fukuoka, Japan': '福岡',
  'Ebisu, Tokyo, Japan': '東京・恵比寿',
  'Beekman Beer Garden Beach Club, New York, USA': 'Beekman Beer Garden Beach Club（米国・ニューヨーク）',
  'New York, USA &middot; Academy residency': '米国・ニューヨーク（アカデミー滞在期間）',
  'Tokyo, Japan': '東京'
};

const months = 'January February March April May June July August September October November December'.split(' ');

function liveLabel(label) {
  const [place, artists] = label.split(' &middot; with ');
  if (Object.hasOwn(venues, place)) {
    return venues[place] + (artists ? ' · 共演 ' + artists : '');
  }
  const date = label.match(/^(\d{2})(?: ([A-Z][a-z]{2}))?–(\d{2}) ([A-Z][a-z]{2})$/);
  const month = abbr => months.findIndex(m => m.startsWith(abbr)) + 1;
  if (date) {
    const [, from, m1, to, m2] = date;
    return m1 ? month(m1) + '/' + Number(from) + '–' + month(m2) + '/' + Number(to)
      : month(m2) + '/' + Number(from) + '–' + Number(to);
  }
  return label.replace(/^(\d{2}) ([A-Z][a-z]{2})$/, (_, day, abbr) => month(abbr) + '/' + Number(day));
}

function discographyLabel(label) {
  if (label === 'Yuzu ·') return '';
  if (label.includes(' · Track B2 · ')) {
    const [album, , code, date] = label.split(' · ');
    return '『' + album + '』B面2曲目 · ' + code + ' · ' + discographyLabel(date);
  }
  return label
    .replace(/^Discography data from Discogs · (\d+) entries$/, 'Discogs掲載作品 $1件')
    .replace(/^(\d+) releases \/ (\d+) credits$/, '$1作品 / $2クレジット')
    .replace(/ cover artwork$/, 'のジャケット')
    .replace(/^(Updated )?(?:(\d+) )?([A-Z][a-z]+) (\d{4})$/, (value, updated, day, month, year) => {
      const m = months.indexOf(month) + 1;
      if (!m) return value;
      return (updated ? '更新 ' : '') + year + '年' + m + '月' + (day ? day + '日' : '');
    });
}

function localize(path, text) {
  const label = text.trim();
  if (!label) return text;
  let result;
  const nav = label.match(/^(Previous|Next) \/ (.+)$/);
  if (nav && Object.hasOwn(sections, nav[2])) {
    result = (nav[1] === 'Previous' ? '前へ / ' : '次へ / ') + sections[nav[2]];
  } else if (Object.hasOwn(translations[path], label)) result = translations[path][label];
  else if (Object.hasOwn(common, label)) result = common[label];
  else if (path === '/live/') result = liveLabel(label);
  else if (path === '/discography/') result = discographyLabel(label);
  else if (path === '/photos/') result = label.replace(/^Photo \/ /, '撮影 / ');
  else if (path === '/press/') result = label.replace(/ · (\d+) (features?|listings?|mentions?|sources?)$/, ' · $1件');
  else if (path === '/highlights/') result = label.replace(/^Highlight (\d{2})$/, '活動 $1').replace(/ source links$/, 'の関連資料');
  return result !== undefined && result !== label ? text.replace(label, () => result) : text;
}

const bio = `<div class="body-copy">
        <div class="profile-summary" aria-label="略歴">
          <p class="kicker">音楽と活動</p>
          <p>EMUFUCKAは、緻密に組み立てたビートに低音と電子音のメロディーを重ねる。ライブでは、その場でリズムや音の重なりを変えながら演奏する。</p>
          <p>2013年、ニューヨークで開催された<a href="/rbma/new-york-2013/">Red Bull Music Academy</a>に参加。翌年にはバルセロナの<a href="/live/sonar-2014/">Sónar</a>と東京の<a href="/live/ultra-japan-2014/">ULTRA JAPAN</a>、2016年には米国オースティンの<a href="/live/sxsw-2016/">SXSW</a>に出演した。</p>
        </div>
        <p class="kicker">リリースと共演</p>
        <p>オランダのFremdtunesから『<a href="/discography/retrace/">Retrace</a>』、Rub-A-Duckから『<a href="/discography/casper/">Casper EP</a>』などを発表。2015年にはゆずの「<a href="/discography/yuzu-remix/">ワンダフルワールド</a>」をリミックスした。2025年には「Square」「Hope」など全9曲を収録したアルバム『<a href="/discography/rebirth/">Rebirth</a>』をリリース。</p>
        <p>Submerse、Djemba Djemba、DZA、Quarta330、Coco Bryceらと楽曲を共同制作。ライブではRustie、Ben UFO、Shlohmo、TOKiMONSTAらと共演した。</p>
        <p class="kicker">Red Bull Music Academyによる紹介（2013年、要約）</p>
        <p>電子音で描く立体的なリズムと、即興や遊び心が入り込む余白。Red Bull Music Academyは、EMUFUCKAの音楽の魅力をこの二つに見いだしている。</p>
      </div>`;

// Only visible text and human-readable attributes are localized. Keep embedded
// player URLs, image paths, fragment identifiers and machine dates unchanged.
export function japaneseMain(path, main) {
  if (!Object.hasOwn(translations, path)) throw new Error('No Japanese page for ' + path);
  if (path === '/') {
    main = main.replace(/<p class="lede">[\s\S]*?<\/p>/,
      '<p class="lede">東京を拠点に活動するビートメイカー、音楽プロデューサーのEMUFUCKA。2013年にニューヨークのRed Bull Music Academyに参加し、Sónar、ULTRA JAPAN、SXSWに出演。アルバム『<a href="/discography/rebirth/">Rebirth</a>』や<a href="/discography/yuzu-remix/">ゆず「ワンダフルワールド」のリミックス</a>を手がける。</p>');
  }
  if (path === '/profile/') {
    main = main.replace(/<div class="body-copy">[\s\S]*?<\/div>(?=\s*<\/section>)/, bio);
  }
  return main
    .replace(/>([^<>]+)</g, (_, text) => '>' + localize(path, text) + '<')
    .replace(/\b(alt|title|aria-label)="([^"]*)"/g, (_, attr, text) => attr + '="' + localize(path, text) + '"');
}
