// The Japanese edition shares the English source markup, media URLs and catalogue.
// Navigation outside <main> and the /ja/ link prefix are added by the site builder.
export const jaMeta = {
  '/': {
    title: 'EMUFUCKA 公式サイト｜東京のビートメイカー・音楽プロデューサー',
    description: '東京を拠点に活動するビートメイカー／プロデューサー、EMUFUCKAの公式サイト。アルバム『Rebirth』、ゆず「ワンダフルワールド」のリミックス、SónarやSXSWのライブ音源を紹介。'
  },
  '/profile/': {
    title: 'EMUFUCKAのプロフィール｜音楽のルーツ、作品、共演者',
    description: 'ラップからビートメイクへ。EMUFUCKAの音楽の原点をたどり、ニューヨークでの「Cavern」の制作やアルバム『Rebirth』、SónarやSXSWでのライブを紹介。'
  },
  '/photos/': {
    title: 'EMUFUCKAのライブ・スタジオ写真｜バルセロナ、東京、ニューヨーク',
    description: 'バルセロナのSónar、YouTube Space Tokyo、ニューヨークのThe Do-OverとRed Bull Music Academyのスタジオで撮影したEMUFUCKAの写真8点。'
  },
  '/highlights/': {
    title: 'EMUFUCKAの主な活動｜Sónar、SXSW、ULTRA JAPAN、RBMA',
    description: 'EMUFUCKAの2013〜2016年の活動から、Red Bull Music Academyへの参加、Sónar、ULTRA JAPAN、SXSWへの出演、「Castle」の映像など6つのトピックを紹介。'
  },
  '/press/': {
    title: 'EMUFUCKAのメディア掲載・放送歴｜インタビューと特集記事',
    description: 'The Japan Times、WIRED日本版、XLR8Rなどに掲載されたEMUFUCKAのインタビューや作品紹介、公演レポートのほか、ラジオでのオンエア情報を掲載。'
  },
  '/video/': {
    title: 'EMUFUCKAの映像｜ライブ、DJセット、「Castle」MV',
    description: 'EMUFUCKAのライブ映像とDJセット、DazedとAllSaintsが制作した「Castle」のミュージックビデオ。2.5Dでのライブは全編を収録。'
  },
  '/audio/': {
    title: 'EMUFUCKAのライブ音源とDJミックス｜SXSW、Sónar、The Do-Over',
    description: 'EMUFUCKAがSXSW、Sónar、The Do-Overで披露したライブセットと、2012年にFremdtunesのために録音したDJミックス「Weather Fremdcast 2」を紹介。'
  },
  '/discography/': {
    title: 'EMUFUCKAのディスコグラフィー｜アルバム・EP・リミックス',
    description: 'EMUFUCKAのアルバム『Rebirth』『Xosmos』、ミニアルバム『Retrace』の収録曲や参加アーティスト、ゆず「ワンダフルワールド」のリミックスなどを紹介。'
  },
  '/live/': {
    title: 'EMUFUCKAのライブ・出演歴｜国内外の公演記録 2012–2019',
    description: '2012〜2019年のEMUFUCKAのライブ記録。東京でのクラブイベント、ニューヨークのThe Do-Over、バルセロナのSónar、オースティンのSXSWなどの出演日、会場、共演者を掲載。'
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
  'Live Set': 'ライブセット'
};

const translations = {
  '/': {
    'Artist highlights': 'アーティスト紹介',
    'Beatmaker / Producer': 'ビートメイカー／プロデューサー',
    'Tokyo, Japan': '東京',
    'Future beats / bass music': 'フューチャービーツ / ベースミュージック',
    'Live at Sónar, Barcelona · 2014': 'Sónar 2014（バルセロナ）',
    'Artist facts': '主な活動',
    'Base': '拠点',
    'Live shows': '主な出演',
    'Featured links': 'プロフィール・音源・作品一覧',
    'Explore': '一覧',
    'EMUFUCKA archive': 'EMUFUCKAのアーカイブ',
    'On record and on stage': '作品とライブ',
    'How EMUFUCKA got into beatmaking.': 'ラップからビートメイクへ。音楽の原点と共演者たち。',
    'From the stage at Sónar to the studios at RBMA.': 'Sónarのステージとニューヨークでのレコーディング風景。',
    '8 photos': '写真8点',
    'Sónar, SXSW and the first ULTRA JAPAN.': 'Sónar、SXSW、初開催のULTRA JAPANへの出演。',
    '6 highlights': '主な活動6件',
    'Interviews, reviews and radio airplay.': '国内外のインタビュー、作品評、ラジオでのオンエア。',
    'Selected coverage': '記事・放送記録',
    'Watch “Castle” and the full 2.5D set.': '2.5Dでのライブと「Castle」のミュージックビデオ。',
    '4 videos': '映像4本',
    'Hear the sets from Austin, Barcelona and New York.': 'オースティン、バルセロナ、ニューヨークのライブ音源。',
    '4 recordings': '音源4本',
    'From Retrace to Rebirth, plus a remix for Yuzu.': '『Retrace』や『Rebirth』の収録曲と、ゆず「ワンダフルワールド」のリミックス。',
    'Releases &amp; credits': 'リリース・参加作品',
    'Club nights in Tokyo and festival dates abroad.': '東京のクラブから海外フェスまで、年ごとの出演記録。',
    '2012–2019': '2012〜2019年'
  },
  '/profile/': {
    'Beatmaker and producer based in Tokyo.': '東京を拠点に活動するビートメイカー／プロデューサー。',
    'Artist profile details': 'アーティスト情報',
    'Based in': '拠点',
    'Future beats / bass music': 'フューチャービーツ / ベースミュージック',
    'Work': '活動',
    'Production / remixes / live sets': '楽曲制作 / リミックス / ライブ'
  },
  '/photos/': {
    'Eight photos from Sónar in Barcelona, YouTube Space Tokyo and Red Bull Music Academy in New York.': 'バルセロナのSónar、東京でのDJセット、ニューヨークでのレコーディングと野外ライブを捉えた8枚。',
    'Photo collection details': '撮影情報',
    'Selected': '点数',
    '8 photographs': '8点',
    'Scenes': '場面',
    'Live / studio': 'ライブ / スタジオ',
    'Cities': '撮影地',
    'Barcelona / Tokyo / New York': 'バルセロナ / 東京 / ニューヨーク',
    'Performance and studio photography': 'ライブ・スタジオ写真',
    'EMUFUCKA performing beside the Red Bull On Air sign at Sónar 2014': '「Red Bull On Air」のサインのそばで演奏するEMUFUCKA（Sónar 2014）',
    'EMUFUCKA under blue lights at YouTube Space Tokyo during RBMA Tokyo 2014': 'RBMA Tokyo 2014で青い照明を浴びて演奏するEMUFUCKA',
    'Multiple exposure of EMUFUCKA under purple stage lights at Sónar': '紫の照明の中で演奏するEMUFUCKAを多重露光で捉えた写真',
    'EMUFUCKA at the controls on a smoke-filled stage at Sónar': 'スモークに包まれたSónarのステージで機材を操作するEMUFUCKA',
    'EMUFUCKA at the outdoor RBMA Radio booth for The Do-Over in New York': 'ニューヨークの野外イベント「The Do-Over」でRBMA Radioのブースに立つEMUFUCKA',
    'EMUFUCKA speaking into a microphone at Red Bull Music Academy in New York': 'ニューヨークのRed Bull Music Academyでマイクを手に話すEMUFUCKA',
    'EMUFUCKA at a mixing console in the Red Bull Music Academy studios in New York': 'ニューヨークのRed Bull Music Academyでミキシング卓に向かうEMUFUCKA',
    'EMUFUCKA seated on the studio floor with a laptop at Red Bull Music Academy in New York': 'ニューヨークのRed Bull Music Academyでスタジオの床に座り、ノートパソコンを使うEMUFUCKA',
    'Location / Fira Montju&iuml;c, Barcelona, Spain': '撮影地 / Fira Montjuïc（スペイン・バルセロナ）',
    'Festival / S&oacute;nar Barcelona 2014 — S&oacute;narD&ocirc;me': 'フェス / Sónar Barcelona 2014 — SónarDôme',
    'Photo credit pending': '撮影者を確認中',
    'Location / YouTube Space Tokyo, Tokyo, Japan': '撮影地 / YouTube Space Tokyo（東京）',
    'DJ set / Red Bull Music Academy Tokyo 2014': 'DJセット / Red Bull Music Academy Tokyo 2014',
    'Location / Beekman Beer Garden Beach Club, New York, USA': '撮影地 / Beekman Beer Garden Beach Club（米国・ニューヨーク）',
    'Event / The Do-Over — Red Bull Music Academy New York 2013': '公演 / The Do-Over — Red Bull Music Academy New York 2013',
    'Location / Monahan Express Company Building, Manhattan, New York, USA': '撮影地 / Monahan Express Company Building（米国・ニューヨーク、マンハッタン）',
    'First-floor lecture hall / Red Bull Music Academy New York 2013': '1階講堂 / Red Bull Music Academy New York 2013',
    'Bedroom Studios, seventh floor / Red Bull Music Academy New York 2013': '7階 Bedroom Studios / Red Bull Music Academy New York 2013'
  },
  '/highlights/': {
    'From Red Bull Music Academy in New York to the V-ROX showcase at SXSW in Austin.': 'ニューヨークのRed Bull Music Academyでの制作からオースティンのSXSW出演まで、2013〜2016年の活動を振り返る。',
    'Career highlights': '主な活動',
    'Selected': '主な活動',
    '6 highlights': '6件',
    'Festivals': 'フェス',
    'Projects': '企画',
    'iFLYER Event': 'iFLYER 公演情報',
    'iFLYER Artists': 'iFLYER 出演者',
    'iFLYER lineup announcement': 'iFLYER 出演者発表',
    'iFLYER Timetable': 'iFLYER タイムテーブル',
    'Sónar 2014 — Live at SónarDôme': 'Sónar 2014 — SónarDômeでのライブ',
    '&ldquo;Castle&rdquo; — New Music Cities: Tokyo by Dazed &times; AllSaints': '「Castle」ミュージックビデオ（Dazed × AllSaints『New Music Cities: Tokyo』）',
    'Soulection Japan Tour 2014 — Tokyo': 'Soulection Japan Tour 2014 東京公演',
    'Sónar and Red Bull Music Academy source links': 'SónarとRed Bull Music Academyの関連資料',
    'Dazed and AllSaints source links': 'DazedとAllSaintsの関連資料',
    'RBMA alumni directory': 'RBMA 卒業生一覧'
  },
  '/press/': {
    'Interviews with EMUFUCKA, reviews of his records, radio playlists and reports from the shows.': 'EMUFUCKAへのインタビューや作品評、ラジオでのオンエア情報、国内外の公演レポートを媒体別に紹介。',
    'Press overview': '掲載情報',
    'Coverage': '媒体',
    'Print / online / radio': '雑誌・新聞 / ウェブ / ラジオ',
    'Selection': '内容',
    'Interviews / reviews / live reports': 'インタビュー / 作品評 / 公演レポート',
    'Links': 'リンク先',
    'Original sources': '掲載元',
    'Press coverage summary': '掲載件数',
    'Articles': '記事',
    'News &amp; events': 'ニュース・公演情報',
    'Radio broadcasts': 'ラジオ放送',
    'Related links': '関連リンク',
    'Release &amp; event listings': '作品・公演情報',
    'Mentions without links': 'その他の掲載・放送（リンクなし）',
    'Sources with multiple entries': '掲載・放送が複数回ある媒体',
    'Outlets with multiple entries': '掲載・放送が複数回ある媒体',
    'Press coverage grouped by category': '種類別の掲載記録'
  },
  '/video/': {
    'Watch the full 2.5D set, a performance from the Soulection Japan Tour, a DJ set at YouTube Space Tokyo and the video for &ldquo;Castle.&rdquo;': '2.5Dでのフルセット、YouTube Space TokyoでのDJプレイ、Soulectionの東京公演に加え、DazedとAllSaintsが手がけた「Castle」のミュージックビデオを紹介。',
    'Video overview': '映像の概要',
    'MV series': 'MV企画',
    'Videos': '本数',
    'Formats': '種類',
    'DJ set / live set / music video': 'DJセット / ライブセット / ミュージックビデオ',
    'EMUFUCKA live performances and the “Castle” music video': 'EMUFUCKAのライブ映像と「Castle」のミュージックビデオ',
    'DJ Set': 'DJセット',
    'Music Video': 'ミュージックビデオ',
    'EMUFUCKA at YouTube Space Tokyo — RBMA Tokyo 2014': 'EMUFUCKAのDJセット — YouTube Space Tokyo（RBMA Tokyo 2014）',
    'EMUFUCKA Live in Tokyo — Soulection Japan Tour 2014': 'EMUFUCKAのライブ — Soulection Japan Tour 2014 東京公演',
    'EMUFUCKA Live at 2.5D — Full Set (2012)': 'EMUFUCKAのライブ — 2.5D（2012年、フルセット）',
    'EMUFUCKA — &ldquo;Castle&rdquo; (Dazed &amp; Confused × AllSaints)': 'EMUFUCKA「Castle」（Dazed &amp; Confused × AllSaints 制作）'
  },
  '/audio/': {
    'Listen to EMUFUCKA at SXSW, Sónar and The Do-Over, plus a DJ mix he recorded for the Dutch label Fremdtunes.': 'SXSW、Sónar、The Do-Overでのライブ音源と、オランダのレーベルFremdtunesのために録音したDJミックス。',
    'Audio overview': '音源の概要',
    'Collection': '内容',
    '3 live sets / 1 DJ mix': 'ライブ音源3本 / DJミックス1本',
    'Recordings': '本数',
    'EMUFUCKA live sets and DJ mix': 'EMUFUCKAのライブセットとDJミックス',
    'DJ Mix': 'DJミックス',
    'Live at SXSW — Austin, 19 March 2016': 'SXSWでのライブ — オースティン（2016年3月19日）',
    'S&oacute;nar Sessions 2014 — RBMA Radio, Barcelona': 'Sónar Sessions 2014 — RBMA Radio（バルセロナ）',
    'Live at The Do-Over — RBMA New York 2013': 'The Do-Overでのライブ — RBMA New York 2013',
    'Weather Fremdcast 2 — EMUFUCKA Mix (2012)': 'Weather Fremdcast 2 — EMUFUCKAのDJミックス（2012年）'
  },
  '/discography/': {
    'Explore EMUFUCKA’s albums, EPs and singles, along with the tracks he produced or remixed for other artists.': 'EMUFUCKAのアルバム、EP、シングルに加え、プロデュースやリミックス、客演で参加した作品も紹介。',
    'Discography details': 'ディスコグラフィー概要',
    'Formats': '種類',
    'Albums / EPs / singles': 'アルバム / EP / シングル',
    'Production / remixes / guest appearances': 'プロデュース / リミックス / 客演',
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
    'Primary artist': '本人名義',
    'Track appearance': '楽曲収録',
    'Appearance': '参加',
    'Unofficial release': '非公式作品',
    'Remix': 'リミックス',
    'Featured artist': '客演',
    'Track list': '収録曲',
    'Selected tracks': '参加曲',
    'Produced by EMUFUCKA': 'プロデュース / EMUFUCKA',
    'Remixed by EMUFUCKA': 'リミックス / EMUFUCKA',
    'Featuring EMUFUCKA': '客演 / EMUFUCKA',
    'Self-released by EMUFUCKA': 'EMUFUCKAの自主リリース',
    'No label': 'レーベルなし',
    'Artwork unavailable': '画像なし',
    'Released': 'リリース日',
    'Label': 'レーベル',
    'Format': '形式',
    'Credit': 'クレジット',
    'Tracks credited': '参加曲数',
    'Open on Discogs': 'Discogsで見る',
    'Digital release': '配信開始日',
    'Label date': '発売日（レーベル発表）',
    'Discogs date': '発売日（Discogs）',
    'Listen on TuneCore': 'TuneCoreで配信先を選ぶ',
    'Additional remix': 'その他のリミックス',
    'Yuzu': 'ゆず',
    'Yuzu discography': 'ゆずのディスコグラフィー',
    'Remix credit': 'リミックスのクレジット'
  },
  '/live/': {
    'Selected performances in Japan and abroad. Date ranges show the full duration of a festival or residency.': '国内外の主な公演を年ごとに紹介。日付は出演日またはイベントの開催期間。',
    'Live details': '公演記録の概要',
    'Appearances': '出演',
    'Clubs / festivals / Red Bull Music Academy': 'クラブ / フェス / Red Bull Music Academy',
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
    'TOHO Cinemas Roppongi Hills': 'TOHOシネマズ 六本木ヒルズ'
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
  'Anthéa, Antibes, France': 'Anthéa（フランス・アンティーブ）',
  'Amsterdam, Netherlands': 'オランダ・アムステルダム',
  'Antwerp, Belgium': 'ベルギー・アントワープ',
  'Breda, Netherlands': 'オランダ・ブレダ',
  'Oostende, Belgium': 'ベルギー・オーステンデ',
  'Tokyo Odaiba Ultra Park, Tokyo, Japan': 'TOKYO ODAIBA ULTRA PARK（東京・お台場）',
  'Hilvarenbeek, Netherlands': 'オランダ・ヒルファーレンベーク',
  'Nakano, Tokyo, Japan': '東京・中野',
  'Shibuya, Tokyo, Japan': '東京・渋谷',
  'Fira Montju&iuml;c, Barcelona, Spain': 'Fira Montjuïc（スペイン・バルセロナ）',
  'Seoul, South Korea': '韓国・ソウル',
  'Fukuoka, Japan': '福岡',
  'Ebisu, Tokyo, Japan': '東京・恵比寿',
  'Beekman Beer Garden Beach Club, New York, USA': 'Beekman Beer Garden Beach Club（米国・ニューヨーク）',
  'New York, USA &middot; Academy dates': '米国・ニューヨーク（アカデミー開催期間）',
  'Tokyo, Japan': '東京'
};

const months = 'January February March April May June July August September October November December'.split(' ');

function liveLabel(label) {
  const [place, artists] = label.split(' &middot; with ');
  if (Object.hasOwn(venues, place)) {
    return venues[place] + (artists ? ' · 共演　' + artists.replace('Takkyu Ishino', '石野卓球').replaceAll(' &amp; ', '、') : '');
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
  else if (path === '/press/') result = label.replace(/ · (\d+) (articles?|items?|broadcasts?|listings?|mentions?|links?)$/, ' · $1件');
  else if (path === '/highlights/') result = label.replace(/^Highlight (\d{2})$/, 'ハイライト $1').replace(/ source links$/, 'の関連資料');
  return result !== undefined && result !== label ? text.replace(label, () => result) : text;
}

const bio = `<div class="body-copy">
        <div class="profile-summary" aria-label="略歴">
          <p class="kicker">ラップからビートメイクへ</p>
          <p>ラップをしていた頃、EMUFUCKAは地元のレコード店でMadlibとJ Dillaのビートに出会った。あのリズムがどう生まれるのかを知りたくて、ふたりの曲を何度も聴き返した。</p>
          <p>EMUFUCKAは細かく刻むドラムと深いベースに電子音のメロディーを重ねる。Red Bull Music Academyは、緻密なアレンジに即興の余地と遊び心を残す点に注目し、彼を「フューチャービーツの魔術師」と評した。</p>
        </div>
        <p class="kicker">作品とコラボレーション</p>
        <p>2012年、Count Bass Dを迎えたミニアルバム『<a href="/discography/retrace/">Retrace</a>』をオランダのFremdtunesから発表。2013年にはニューヨークの<a href="/rbma/new-york-2013/">Red Bull Music Academy</a>に参加し、「Cavern」を制作した。この曲は翌年、Black Hole Recordings傘下のRub-A-Duckからリリースした『<a href="/discography/casper/">Casper EP</a>』の冒頭を飾った。</p>
        <p>Submerse、Djemba Djemba、DZA、Quarta330、Coco Bryce、Virtual BoyのKing Henry、My Dry Wet Mess、Tokyo Handsらと制作をともにした。2015年には<a href="/discography/yuzu-remix/">ゆず「ワンダフルワールド」</a>をリミックス。音源は限定12インチ盤に収録された。</p>
        <p>2025年のアルバム『<a href="/discography/rebirth/">Rebirth</a>』は、VesperTownとの共作「Square」で幕を開ける。最後にもう一度、今度は8ビット版の「Square」が流れる。</p>
        <p class="kicker">国内外のステージ</p>
        <p>2013年のニューヨーク滞在中にThe Do-Overでライブを披露。翌年はバルセロナの<a href="/live/sonar-2014/">Sónar</a>、東京で初開催された<a href="/live/ultra-japan-2014/">ULTRA JAPAN</a>のステージに立った。</p>
        <p>ウラジオストクの音楽フェス「V-ROX」には2度出演。2016年には、同フェスが米国オースティンの<a href="/live/sxsw-2016/">SXSW</a>で開いたショーケースにも参加した。フランスのFuture Nowをはじめ、欧州各地でもライブを行っている。これまでにRustie、Ben UFO、Shlohmo、TOKiMONSTAらと共演。</p>
      </div>`;

// Only visible text and human-readable attributes are localized. Keep embedded
// player URLs, image paths, fragment identifiers and machine dates unchanged.
export function japaneseMain(path, main) {
  if (!Object.hasOwn(translations, path)) throw new Error('No Japanese page for ' + path);
  if (path === '/') {
    main = main.replace(/<p class="lede">[\s\S]*?<\/p>/,
      '<p class="lede">東京を拠点に活動するビートメイカー／プロデューサー、EMUFUCKA。緻密に打ち込んだビートと太い低音に電子音の旋律を重ね、ライブでは即興でリズムを組み替える。2015年に<a href="/discography/yuzu-remix/">ゆず「ワンダフルワールド」のリミックス</a>を手がけ、2025年にアルバム『<a href="/discography/rebirth/">Rebirth</a>』を発表。</p>');
  }
  if (path === '/profile/') {
    main = main.replace(/<div class="body-copy">[\s\S]*?<\/div>(?=\s*<\/section>)/, bio);
  }
  return main
    .replace(/>([^<>]+)</g, (_, text) => '>' + localize(path, text) + '<')
    .replace(/\b(alt|title|aria-label)="([^"]*)"/g, (_, attr, text) => attr + '="' + localize(path, text) + '"');
}
