// Public release details, shared with the archive. Digital dates identify the
// artist's distribution edition. Preserve source records for other editions.
export const rebirth = {
  date: '2025-01-20',
  tracks: [
    'Square (feat. VesperTown)', 'Hope (feat. Deech)', 'Sapphire Sphynx (feat. VAPERROR)',
    'Garnet (feat. Rottheo)', 'Topaz (feat. Rottheo)', 'Slash', 'Tic', 'Samurai (8-Bit)', 'Square (8-bit)'
  ],
  url: 'https://linkco.re/16x70EYe'
};

export const yuzu = {
  name: 'ワンダフルワールド (Emufucka Remix)',
  album: 'NININ SANKYAKU YUZU MEGA MIX',
  date: '2015-09-30',
  url: 'https://yuzu-official.com/contents/discography/83d6baf4-1703-494b-afed-d3d3f54595ee',
  credit: 'https://hifumi-inc.co.jp/team/emufucka/',
  catalog: 'SNJC-38901',
  position: 'B2'
};

// Track order is edition-specific. Keep the seven-inch and digital editions
// distinct, even when a label lists them on one Bandcamp page.
const site = 'https://www.emufucka.com';
const rubADuck = 'https://www.beatport.com/label/rub-a-duck/21436';
const labelTracks = [rubADuck, 'Rub-A-Duck on Beatport', 'BeatportのRub-A-Duck配信カタログ'];
const fremd = slug => ['https://fremdtunes.bandcamp.com/album/' + slug, 'Listen on Fremdtunes Bandcamp', 'FremdtunesのBandcampで聴く'];
const tuneCore = (url, name = '') => [url, name ? 'Listen to ' + name + ' via TuneCore' : 'Listen via TuneCore Japan',
  name ? 'TuneCoreで「' + name + '」を聴く' : 'TuneCoreで配信先を選ぶ'];

const records = [
  {
    slug: 'rebirth', id: 37484403, title: 'Rebirth', type: 'Album', label: 'YNS Records',
    date: rebirth.date, tracks: rebirth.tracks,
    description: 'EMUFUCKA opens and closes Rebirth with two versions of “Square”. The nine-track album came out on YNS Records on 20 January 2025.',
    jaDescription: '2025年1月20日にYNS Recordsから配信を開始したEMUFUCKAのアルバム『Rebirth』。全9曲の最初と最後に、異なるバージョンの「Square」を収録。',
    note: 'VesperTown co-produced the opening “Square”, with Deech joining on “Hope” and VAPERROR on “Sapphire Sphynx”. Rottheo worked on two consecutive tracks, “Garnet” and “Topaz”. After “Slash” and “Tic”, the album ends with an 8-bit pairing of “Samurai” and “Square”.',
    jaNote: '冒頭の「Square」はVesperTown、「Hope」はDeech、「Sapphire Sphynx」はVAPERRORとの共同制作。続く「Garnet」と「Topaz」にRottheoが参加した。「Slash」「Tic」を挟み、最後の2曲では「Samurai」と「Square」が8ビットの音色で並ぶ。',
    links: [tuneCore(rebirth.url)], related: ['xosmos', 'casper']
  },
  {
    slug: 'xosmos', id: 16737408, title: 'Xosmos', type: 'Album', label: 'YNS Records', date: '2020-12-28',
    tracks: ['Xosmos', 'Brain Machine', 'Lunatic High', 'Inherit the Stars', 'The Heater (feat. Tableek)', 'Missing Score',
      'Codes and Ciphers', 'Galactic Soul (feat. Mizube)', 'Sith', 'Ganymede', '12 Knights', 'Apocalypse'],
    description: 'Tableek and Mizube feature on Xosmos, a 12-track EMUFUCKA album released by YNS Records in December 2020.',
    jaDescription: 'TableekとMizubeが参加したEMUFUCKAのアルバム『Xosmos』。2020年12月にYNS Recordsからリリースした全12曲。',
    note: 'Four titles trace a line back to Select EP, issued by Citywurl in 2011. “Brain Machine” and “Inherit the Stars” return alongside “The Heater” with Tableek and “Galactic Soul” with Mizube. The penultimate track, “12 Knights”, also opened Quark/4 in 2013.',
    jaNote: '「Brain Machine」「Inherit the Stars」、Tableekを迎えた「The Heater」、Mizubeが参加した「Galactic Soul」の4曲は、2011年の『Select EP』にも収録された。終盤の「12 Knights」は、2013年の『Quark/4』で冒頭を飾った曲だ。',
    links: [tuneCore('https://linkco.re/zh8BdV0b')], related: ['select-ep', 'quark-4', '87-til-infinity']
  },
  {
    slug: '87-til-infinity', id: 16357167, title: '87 ’til Infinity', type: 'Album', label: 'YNS Records', date: '2020-11-30',
    tracks: ['Look My Way', 'One Last Farewell', 'I Know Happy', 'Two As One', 'Tokyo Graffiti', 'Planet Plague',
      'Lost 4 Words', 'Get It A Try', 'Sweet Little Mysteries', 'Think Ever', 'Weep 4 Joy', "Memory's A Way",
      'Elixer', 'Sarah', 'Allright', 'A Little Dream'],
    description: 'EMUFUCKA’s 87 ’til Infinity brings together 16 short tracks on YNS Records, from “Look My Way” to “A Little Dream”.',
    jaDescription: 'EMUFUCKAが2020年11月に発表した『87 ’til Infinity』。「Look My Way」から「A Little Dream」まで、全16曲を収録。',
    note: 'Each track runs under three minutes. At the midpoint, “Get It A Try” leads into the 49-second “Sweet Little Mysteries”, the shortest piece on the record. YNS Records released Xosmos four weeks later.',
    jaNote: 'すべての曲が3分以内に収まる。アルバムの折り返しでは、8曲目の「Get It A Try」に最短の「Sweet Little Mysteries」が続く。長さはわずか49秒。この4週間後に、同じYNS Recordsから『Xosmos』を発表した。',
    links: [tuneCore('https://linkco.re/c22atN27')], related: ['xosmos', 'rebirth']
  },
  {
    slug: 'rosy-inna', id: 10894497, title: 'Rosy / Inna', type: 'Single', label: 'YNS Records', date: '2017-08-09', vinyl: true,
    tracks: ['Rosy', 'Inna'],
    description: 'EMUFUCKA paired two beatless compositions on Rosy / Inna, a 2017 seven-inch limited to 300 copies.',
    jaDescription: 'EMUFUCKAが2017年に300枚限定で発表した7インチ盤『Rosy / Inna』。自然と宇宙をテーマに、ビートを使わずに作曲した2曲。',
    note: 'A low cello opens “Rosy”. Violin and piano come in above it, followed by flute and harp. Daniel Castrejon designed the artwork. The two sides also appeared as separate digital singles, “Rosy” on 8 August and “Inna” on 29 November 2017.',
    jaNote: '「Rosy」は低いチェロの音で始まり、バイオリンとピアノに続いてフルートやハープが加わる。アートワークはDaniel Castrejonが担当。配信版はそれぞれシングルとして、2017年8月8日に「Rosy」、11月29日に「Inna」を発表した。',
    links: [tuneCore('https://linkco.re/rdQSbGGH', 'Rosy'), tuneCore('https://linkco.re/A4pRynr2', 'Inna'),
      ['https://xlr8r.com/mp3/emufucka-rosy/', 'XLR8R on the seven-inch', 'XLR8Rによる7インチ盤の紹介']],
    related: ['island', '87-til-infinity']
  },
  {
    slug: 'yuzu-remix', title: 'Yuzu — Wonderful World (Emufucka Remix)', jaTitle: 'ゆず「ワンダフルワールド (Emufucka Remix)」',
    date: yuzu.date,
    description: 'EMUFUCKA remixed “ワンダフルワールド” by Japanese duo Yuzu. The remix closes side B of NININ SANKYAKU YUZU MEGA MIX, a limited 12-inch released in September 2015.',
    jaDescription: 'ゆずの「ワンダフルワールド」をEMUFUCKAがリミックス。2015年9月30日発売の限定12インチ盤『NININ SANKYAKU YUZU MEGA MIX』のB面2曲目に収録。',
    note: 'Yuzu performed the medley at Yokohama Stadium on 15 and 16 August 2015 in collaboration with the creative collective Shibu House. The record captures seven songs from those shows. On side B, the EMUFUCKA remix follows “向日葵ガ咲ク時” remixed by Mikeneko Homeless.',
    jaNote: '2015年8月15日・16日の「ゆず 弾き語りライブ 2015 二人参客 in 横浜スタジアム」で、ゆずとクリエイター集団・渋家がコラボレーションした「柚渋メドレー」。そのライブ音源全7曲を収めたレコードのB面には、三毛猫ホームレスによる「向日葵ガ咲ク時」と、EMUFUCKAによる「ワンダフルワールド」が並ぶ。',
    links: [[yuzu.url, 'Yuzu’s official vinyl track list', 'ゆず公式ディスコグラフィーで収録順を見る'],
      [yuzu.credit, 'Remix credit at Hifumi', '株式会社一二三の制作実績'],
      ['https://www.cdjapan.co.jp/product/SNJC-38901', 'CDJapan’s edition notes and remix credits', 'CDJapanの公演情報とリミックス一覧']],
    related: ['cocofucka', 'casper']
  },
  {
    slug: 'island', id: 6195115, title: 'Island', type: 'EP', label: 'Fremdtunes', date: '2014-10-20',
    tracks: ['Mist', '10000', 'Flowers', 'Reflection'],
    description: 'Island is EMUFUCKA’s four-track EP for Dutch label Fremdtunes, released in October 2014.',
    jaDescription: 'オランダのFremdtunesから2014年10月にリリースしたEMUFUCKAの4曲入りEP『Island』。',
    note: '“Mist”, “10000” and “Flowers” each run under three minutes, leaving the longest stretch for “Reflection”, the four-minute closer. EMUFUCKA wrote and produced all four pieces. Mister Adam created the cover and Budy Mokoginta mastered the EP.',
    jaNote: '「Mist」「10000」「Flowers」と3分に満たない曲が続き、最後の「Reflection」で初めて4分を超える。全曲の作曲とプロデュースをEMUFUCKAが手がけ、ジャケットをMister Adam、マスタリングをBudy Mokogintaが担当した。',
    links: [fremd('island')], related: ['retrace', 'planar-rift']
  },
  {
    slug: 'casper', id: 5676849, title: 'Casper EP', type: 'EP', label: 'Rub-A-Duck', date: '2014-04-21',
    tracks: ['Cavern', 'Planet', 'Planet (Tokyo Hands Remix)', 'Castle', 'Castle (Deech Remix)'],
    description: 'Casper EP pairs EMUFUCKA’s “Planet” and “Castle” with remixes by Tokyo Hands and Deech on Rub-A-Duck.',
    jaDescription: 'EMUFUCKAが2014年4月にRub-A-Duckから発表した『Casper EP』。「Cavern」「Planet」「Castle」の3曲と、Tokyo HandsとDeechによるリミックスを収録。',
    note: 'After “Cavern”, the EP plays each original directly before its remix. Tokyo Hands takes on “Planet” and Deech closes with “Castle”. Dazed and AllSaints also brought “Castle” to the screen for the Tokyo installment of New Music Cities.',
    jaNote: '1曲目は「Cavern」。続く「Planet」の直後にはTokyo Handsのリミックスを、「Castle」の直後にはDeechのリミックスを配した。「Castle」はDazedとAllSaintsによる東京の音楽シーンを追う映像企画にも登場する。',
    links: [['/video/', 'Watch the “Castle” music video', '「Castle」のミュージックビデオを見る'], ['/rbma/new-york-2013/', '“Cavern” at RBMA New York', 'RBMAニューヨークでの「Cavern」制作記録'], labelTracks],
    related: ['balthasar', 'melchior', 'rebirth']
  },
  {
    slug: 'balthasar', id: 5562300, title: 'Balthasar', type: 'EP', label: 'Rub-A-Duck', date: '2014-03-31',
    tracks: ['Shadows', 'Purge', 'Strip', 'Strip (Seapoint Remix)'],
    description: 'Balthasar is EMUFUCKA’s March 2014 EP on Rub-A-Duck, with a closing remix of “Strip” by Seapoint.',
    jaDescription: 'EMUFUCKAが2014年3月にRub-A-Duckから発表したEP『Balthasar』。「Shadows」「Purge」「Strip」の3曲とSeapointによるリミックスを収録。',
    note: '“Shadows” and “Purge” lead into two versions of “Strip”. Beatport lists the original at 140 BPM and Seapoint’s remix at 70 BPM, both in C minor. The two cuts sit back to back at the end of the EP.',
    jaNote: '「Shadows」と「Purge」に続き、後半には「Strip」の2つのバージョンが並ぶ。Beatportの表記では原曲が140 BPM、Seapointのリミックスが70 BPM。どちらもハ短調で、拍の取り方を聴き比べられる。',
    links: [labelTracks], related: ['melchior', 'casper']
  },
  {
    slug: 'melchior', id: 5455985, title: 'Melchior', type: 'EP', label: 'Rub-A-Duck', date: '2014-02-24',
    tracks: ['Kings', 'Porygon', 'Porygon (King Henry Remix)'],
    description: 'EMUFUCKA released Melchior on Rub-A-Duck in February 2014, with “Kings”, “Porygon” and a King Henry remix.',
    jaDescription: '2014年2月にRub-A-Duckから発表したEMUFUCKAのEP『Melchior』。「Kings」と「Porygon」、King Henryによる「Porygon」のリミックスを収録。',
    note: '“Kings” opens at 150 BPM. The two takes on “Porygon” share a tempo of 140 BPM, with King Henry’s version following the original. Two further EPs on Rub-A-Duck followed that spring, Balthasar in March and Casper in April.',
    jaNote: '150 BPMの「Kings」で幕を開け、続く「Porygon」では原曲とKing Henryのリミックスがともに140 BPMで並ぶ。翌月に『Balthasar』、4月に『Casper EP』を同じレーベルからリリースした。',
    links: [labelTracks], related: ['balthasar', 'casper']
  },
  {
    slug: 'quark-4', id: 4415274, title: 'Quark/4', type: 'EP', label: 'Loveless Records', date: '2013-03-25',
    tracks: ['12 Knights', 'Xanadu', "Urza’s Rage", 'Fairy Dance', '12 Knights (mmmmmm Remix)', 'Xanadu (Submerse Remix)', 'Voodoo (Dnte Remix)'],
    description: 'Quark/4 is EMUFUCKA’s seven-track 2013 release on Loveless Records, featuring remixes by mmmmmm, Submerse and Dnte.',
    jaDescription: 'Loveless Recordsから2013年に発表したEMUFUCKAの『Quark/4』。mmmmmm、Submerse、Dnteがリミキサーとして参加した。',
    note: 'The first four recordings are originals. The closing sequence revisits the opening pair, “12 Knights” and “Xanadu”, before Dnte’s remix of “Voodoo”. “12 Knights” would appear again on Xosmos seven years later.',
    jaNote: '冒頭の4曲はオリジナル。5曲目からは、1曲目の「12 Knights」と2曲目の「Xanadu」がリミックスで再び登場し、Dnteによる「Voodoo」が続く。「12 Knights」は7年後のアルバム『Xosmos』にも収録された。',
    links: [['https://www.discogs.com/release/4415274-Emufucka-Quark4', 'Quark/4 on Discogs', 'Discogsで『Quark/4』の収録情報を見る']],
    related: ['xosmos', 'retrace']
  },
  {
    slug: 'cocofucka', id: 4121270, title: 'Cocofucka', type: 'Single', label: 'Fremdtunes', date: '2012-12-03', vinyl: true,
    tracks: ["Hyperion (Coco’s Trap Drama Edit)", 'Coco Slang (Emufucka Remix)'],
    description: 'EMUFUCKA and Coco Bryce trade remixes across two sides of Cocofucka, a limited seven-inch released by Fremdtunes in 2012.',
    jaDescription: 'EMUFUCKAとCoco Bryceがお互いの楽曲をリミックスした『Cocofucka』。2012年にFremdtunesから限定7インチ盤で発売。',
    note: 'Coco Bryce takes the A-side with an edit of EMUFUCKA’s “Hyperion” from Retrace. On the flip, EMUFUCKA remixes “Coco Slang” by Coco Bryce and New Slang’s project of the same name. The digital edition adds a VIP version of “Hyperion” and an instrumental take on the B-side.',
    jaNote: 'A面は『Retrace』収録の「Hyperion」をCoco Bryceが再構成したもの。B面ではCoco BryceとNew Slangのユニット、Coco Slangの同名曲をEMUFUCKAが手がけた。配信版には「Hyperion」のVIPリミックスと、B面のインスト版も収録。',
    links: [fremd('cocofucka')], related: ['retrace', 'yuzu-remix']
  },
  {
    slug: 'retrace', id: 4124646, title: 'Retrace', type: 'Album', label: 'Fremdtunes', date: '2012-09-24',
    tracks: ['Time Wizard', "Can’t Nobody Step to Him (feat. Count Bass D)", 'Orbit Unlimited', 'Hyperion', 'Paths to Otherwhere',
      'Time Wizard (Quarta 330 Remix)', 'Orbit Unlimited (My Dry Wet Mess Remix)', 'Hyperion (Coco’s Trap Drama Edit)',
      'Paths to Otherwhere (Jazzo & Melodiesinfonie Remix)', 'Ryvius'],
    description: 'Retrace is a ten-track EMUFUCKA mini-album on Fremdtunes, featuring Count Bass D and remixes by Quarta 330, My Dry Wet Mess, Coco Bryce and Jazzo & Melodiesinfonie.',
    jaDescription: '2012年にFremdtunesから発表したEMUFUCKAのミニアルバム『Retrace』。Count Bass Dを迎えた楽曲と4つのリミックスを含む全10曲。',
    note: 'Questions about space, time and the fate of the universe inspired Retrace. Count Bass D joins the second track. Four remixes follow the opening five songs, then “Ryvius” closes the record. Mister Adam designed the cover for Fremdtunes catalogue FR2012-10.',
    jaNote: '宇宙の行く末と時間・空間の関係をテーマに制作した一作。2曲目にはCount Bass Dが参加。前半の5曲に続いてQuarta 330、My Dry Wet Mess、Coco Bryce、Jazzo & Melodiesinfonieのリミックスが並び、「Ryvius」で締めくくる。アートワークはMister Adamが担当した。品番はFR2012-10。',
    links: [fremd('retrace')], related: ['cocofucka', 'planar-rift', 'island']
  },
  {
    slug: 'planar-rift', id: 4124733, title: 'Planar Rift', type: 'EP', label: 'Fremdtunes', date: '2012-03-22',
    tracks: ['Paradigm City', 'Ghost of a Rose', 'Paradigm City (St. Andrew Remix)', 'Ghost of a Rose (DZA Remix)'],
    description: 'Planar Rift marked EMUFUCKA’s debut on Fremdtunes in March 2012. St. Andrew and DZA rework the EP’s two originals.',
    jaDescription: 'EMUFUCKAがFremdtunesから初めて発表したEP『Planar Rift』。2012年3月発売。St. AndrewとDZAがリミックスを手がけた。',
    note: 'Los Angeles producer St. Andrew stretches “Paradigm City” from just over two and a half minutes to more than seven. Moscow’s DZA takes on “Ghost of a Rose”. Six months later, EMUFUCKA returned to the Dutch label with Retrace.',
    jaNote: '約2分半の「Paradigm City」を、ロサンゼルスのSt. Andrewが7分を超える曲に展開した。もう一つの原曲「Ghost of a Rose」をリミックスしたのはモスクワのDZA。半年後には同じレーベルから『Retrace』を発表した。',
    links: [fremd('planar-rift')], related: ['retrace', 'select-ep']
  },
  {
    slug: 'select-ep', id: 2813807, title: 'Select EP', type: 'EP', label: 'Citywurl', date: '2011-03-01',
    tracks: ['Brain Machine', 'Inherit the Stars', 'The Heater (feat. Tableek)', "Lovin’ You", 'Galactic Soul (feat. Mizube)', 'August (feat. Count Bass D)'],
    description: 'EMUFUCKA’s Select EP came out on Brussels label Citywurl in 2011. Tableek, Mizube and Count Bass D appear across six tracks.',
    jaDescription: 'ベルギー・ブリュッセルのCitywurlから2011年に発表したEMUFUCKAの『Select EP』。Tableek、Mizube、Count Bass Dが参加した全6曲。',
    note: '“Brain Machine” and “Inherit the Stars” open the EP. Tableek of Maspyke joins “The Heater”, Mizube appears on “Galactic Soul”, and Count Bass D takes the closing track, “August”. Nine years later, four of these titles resurfaced on Xosmos.',
    jaNote: '冒頭は「Brain Machine」と「Inherit the Stars」。MaspykeのTableekを迎えた「The Heater」、Mizubeが参加した「Galactic Soul」を経て、Count Bass Dとの「August」で締めくくる。全6曲のうち4曲は9年後の『Xosmos』にも収録された。',
    links: [['https://citywurl.bandcamp.com/album/select-ep', 'Listen on Citywurl Bandcamp', 'CitywurlのBandcampで聴く']], related: ['xosmos', 'retrace']
  }
];

const artist = { '@type': 'Person', '@id': site + '/#artist', name: 'EMUFUCKA' };
const coco = { '@type': 'Person', name: 'Coco Bryce' };
const yuzuArtist = { '@type': 'MusicGroup', name: 'ゆず', alternateName: 'Yuzu' };
const pagePath = (slug, ja) => (ja ? '/ja' : '') + '/discography/' + slug + '/';
const cover = record => record.id ? '/data/covers/' + record.id + '.jpg' : undefined;

function schema(record, ja) {
  const { slug, title, date, tracks } = record;
  const base = site + pagePath(slug, false);
  const common = {
    url: site + pagePath(slug, ja),
    description: ja ? record.jaDescription : record.description,
    datePublished: date
  };
  if (slug === 'yuzu-remix') {
    return {
      '@type': 'MusicRecording', '@id': base + '#recording', ...common,
      name: yuzu.name, byArtist: yuzuArtist, contributor: artist, creditText: 'Remix by EMUFUCKA',
      inAlbum: {
        '@type': 'MusicAlbum', name: yuzu.album, byArtist: yuzuArtist, url: yuzu.url,
        albumRelease: { '@type': 'MusicRelease', catalogNumber: yuzu.catalog, datePublished: date }
      }
    };
  }
  const duo = slug === 'cocofucka';
  return {
    '@type': 'MusicAlbum', '@id': base + '#album', ...common,
    name: title, image: site + cover(record), byArtist: duo ? [coco, artist] : artist,
    albumReleaseType: 'https://schema.org/' + record.type + 'Release',
    albumRelease: {
      '@type': 'MusicRelease', name: title, datePublished: date,
      recordLabel: { '@type': 'Organization', name: record.label }
    },
    numTracks: tracks.length,
    track: tracks.map((name, i) => ({
      '@type': 'MusicRecording', '@id': base + '#track-' + (i + 1), name,
      byArtist: duo && i === 1 ? { '@type': 'MusicGroup', name: 'Coco Slang' } : artist,
      ...(duo ? { contributor: i === 1 ? artist : coco } : {})
    }))
  };
}

const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const anchor = (href, text) => '<a href="' + escape(href) + '">' + escape(text) + '</a>';

function body(record, ja) {
  const { slug, tracks, vinyl } = record;
  const t = (en, jp) => ja ? jp : en;
  const date = new Intl.DateTimeFormat(t('en-GB', 'ja-JP'), {
    dateStyle: 'long', timeZone: 'UTC'
  }).format(new Date(record.date));
  const fields = slug === 'yuzu-remix'
    ? [[t('Artist', 'アーティスト'), t('Yuzu', 'ゆず')], [t('Remix', 'リミックス'), 'EMUFUCKA'],
       [t('Record', '収録作品'), yuzu.album], [t('Catalogue', '品番'), yuzu.catalog], [t('Position', '収録位置'), yuzu.position]]
    : [[t('Artist', 'アーティスト'), slug === 'cocofucka' ? 'Coco Bryce & EMUFUCKA' : 'EMUFUCKA'],
       [t('Label', 'レーベル'), record.label]];
  const dateLabel = vinyl ? t('7-inch release', '7インチ発売日') : slug === 'yuzu-remix'
    ? t('12-inch release', '12インチ発売日') : t('Digital release', '配信開始日');
  const trackList = tracks ? '<h2>' + t('Track list', '収録曲') + '</h2>\n<ol>' +
    tracks.map((name, i) => '<li id="track-' + (i + 1) + '">' +
      (vinyl ? (i === 0 ? t('Side A · ', 'A面 · ') : t('Side B · ', 'B面 · ')) : '') +
      escape(name) + '</li>').join('') + '</ol>' : '';
  const sources = record.links.map(([href, en, jp]) => {
    if (href.startsWith('/')) href = t('', '/ja') + href;
    if (href.startsWith('https://linkco.re/')) href += t('?lang=en', '?lang=ja');
    return anchor(href, t(en, jp));
  });
  const related = record.related.map(slug => {
    const item = records.find(candidate => candidate.slug === slug);
    return anchor(pagePath(slug, ja), t(item.title, item.jaTitle || item.title));
  });
  return [
    '<h2>' + t('Release notes', '作品について') + '</h2>',
    '<p>' + escape(t(record.note, record.jaNote)) + '</p>',
    '<dl>' + fields.map(([label, value]) => '<div><dt>' + label + '</dt><dd>' + escape(value) + '</dd></div>').join('') +
      '<div><dt>' + dateLabel + '</dt><dd><time datetime="' + record.date + '">' + date + '</time></dd></div></dl>',
    '<p>' + sources.join(' · ') + '</p>',
    trackList,
    '<h2>' + t('Related releases', '関連作品') + '</h2>',
    '<p>' + related.join(' · ') + '</p>'
  ].filter(Boolean).join('\n');
}

export const musicPages = records.map(record => ({
  id: record.id, slug: record.slug, image: cover(record), tracks: record.tracks,
  title: record.title, description: record.description, body: body(record, false), structured: schema(record, false),
  jaTitle: record.jaTitle || record.title, jaDescription: record.jaDescription,
  jaBody: body(record, true), jaStructured: schema(record, true)
}));
