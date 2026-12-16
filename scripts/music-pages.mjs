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
const labelTracks = [rubADuck, 'Rub-A-Duck on Beatport', 'BeatportでRub-A-Duckの作品を見る'];
const fremd = slug => ['https://fremdtunes.bandcamp.com/album/' + slug, 'Listen on Bandcamp', 'FremdtunesのBandcampで聴く'];
const tuneCore = (url, name = '') => [url, name ? 'Listen to “' + name + '” via TuneCore' : 'Listen via TuneCore Japan',
  name ? 'TuneCoreで「' + name + '」を聴く' : 'TuneCoreで配信先を選ぶ'];

const records = [
  {
    slug: 'rebirth', id: 37484403, title: 'Rebirth', type: 'Album', label: 'YNS Records',
    date: rebirth.date, tracks: rebirth.tracks,
    description: 'EMUFUCKA’s 2025 album Rebirth opens with “Square,” a collaboration with VesperTown. The song returns in an 8-bit version to close the album.',
    jaDescription: 'EMUFUCKAが2025年1月にYNS Recordsから発表したアルバム『Rebirth』。VesperTownと共作した「Square」で始まり、同曲の8ビット版で幕を閉じる全9曲。',
    note: 'The first five tracks are collaborations. EMUFUCKA teams up with Deech on “Hope,” VAPERROR on “Sapphire Sphynx,” and Rottheo on “Garnet” and “Topaz.” He produced the last four tracks solo, including the 8-bit versions of “Samurai” and “Square.”',
    jaNote: '最初の5曲はすべて共作。「Hope」にはDeechが、「Sapphire Sphynx」にはVAPERRORが参加。4曲目の「Garnet」と5曲目の「Topaz」ではRottheoと組んだ。「Slash」以降の4曲は、EMUFUCKAが単独でプロデュースした。',
    links: [tuneCore(rebirth.url)], related: ['xosmos', 'casper']
  },
  {
    slug: 'xosmos', id: 16737408, title: 'Xosmos', type: 'Album', label: 'YNS Records', date: '2020-12-28',
    tracks: ['Xosmos', 'Brain Machine', 'Lunatic High', 'Inherit the Stars', 'The Heater (feat. Tableek)', 'Missing Score',
      'Codes and Ciphers', 'Galactic Soul (feat. Mizube)', 'Sith', 'Ganymede', '12 Knights', 'Apocalypse'],
    description: 'On Xosmos, EMUFUCKA revisits music from two early EPs, Select EP and Quark/4. The 12-track album came out on YNS Records in December 2020.',
    jaDescription: 'EMUFUCKAが2020年12月にYNS Recordsから発表したアルバム『Xosmos』。全12曲のうち5曲は、初期の『Select EP』と『Quark/4』にも収録されている。',
    note: '“Brain Machine” and “Inherit the Stars” date back to 2011’s Select EP, as do “The Heater” with Tableek and “Galactic Soul” with Mizube. The opening track on 2013’s Quark/4, “12 Knights,” now leads into the album’s closing track, “Apocalypse.”',
    jaNote: '2011年の『Select EP』からは、Tableekを迎えた「The Heater」とMizubeが参加した「Galactic Soul」に加え、「Brain Machine」「Inherit the Stars」を収録。2013年の『Quark/4』で幕開けを飾った「12 Knights」は、本作では最終曲「Apocalypse」の直前に登場する。',
    links: [tuneCore('https://linkco.re/zh8BdV0b')], related: ['select-ep', 'quark-4', '87-til-infinity']
  },
  {
    slug: '87-til-infinity', id: 16357167, title: '87 ’til Infinity', type: 'Album', label: 'YNS Records', date: '2020-11-30',
    tracks: ['Look My Way', 'One Last Farewell', 'I Know Happy', 'Two As One', 'Tokyo Graffiti', 'Planet Plague',
      'Lost 4 Words', 'Get It A Try', 'Sweet Little Mysteries', 'Think Ever', 'Weep 4 Joy', "Memory's A Way",
      'Elixer', 'Sarah', 'Allright', 'A Little Dream'],
    description: 'All 16 tracks on EMUFUCKA’s 87 ’til Infinity clock in under three minutes. The shortest, “Sweet Little Mysteries,” lasts just 49 seconds.',
    jaDescription: 'EMUFUCKAのアルバム『87 ’til Infinity』に収められた16曲は、どれも3分に満たない。最も短い「Sweet Little Mysteries」はわずか49秒。',
    note: 'Halfway through the album, four tracks go by in just over four minutes, from “Get It A Try” through “Weep 4 Joy.” EMUFUCKA released 87 ’til Infinity on YNS Records in November 2020, just four weeks before Xosmos.',
    jaNote: '「Get It A Try」から「Weep 4 Joy」まで、中盤の4曲は合わせても4分あまり。EMUFUCKAは2020年11月にYNS Recordsから本作を発表し、4週間後には同じレーベルから『Xosmos』をリリースした。',
    links: [tuneCore('https://linkco.re/c22atN27')], related: ['xosmos', 'rebirth']
  },
  {
    slug: 'rosy-inna', id: 10894497, title: 'Rosy / Inna', type: 'Single', label: 'YNS Records', date: '2017-08-09', vinyl: true,
    tracks: ['Rosy', 'Inna'],
    description: 'On Rosy / Inna, EMUFUCKA turns to neoclassical music with two beatless pieces inspired by nature and the cosmos. The 2017 pressing was limited to 300 copies.',
    jaDescription: 'ビートを離れ、ネオクラシカルに踏み込んだEMUFUCKAの『Rosy / Inna』。自然と宇宙をテーマにした2曲を収め、2017年に300枚限定の7インチ盤として発売された。',
    note: '“Rosy” opens with a sustained low note on the cello. Violin and piano enter in turn, then flute and harp. Daniel Castrejon designed the sleeve. EMUFUCKA also released each side as a digital single, “Rosy” on 8 August and “Inna” on 29 November 2017.',
    jaNote: '「Rosy」の冒頭、チェロの伸びやかな低音にヴァイオリンが重なり、ピアノの高音が響く。やがてフルートとハープも加わる。ジャケットはDaniel Castrejonが手がけた。「Rosy」は2017年8月8日、「Inna」は11月29日に、それぞれシングルとしても配信された。',
    links: [tuneCore('https://linkco.re/rdQSbGGH', 'Rosy'), tuneCore('https://linkco.re/A4pRynr2', 'Inna'),
      ['https://xlr8r.com/mp3/emufucka-rosy/', 'XLR8R on the seven-inch', 'XLR8Rによる7インチ盤の紹介']],
    related: ['island', '87-til-infinity']
  },
  {
    slug: 'yuzu-remix', title: 'Yuzu — Wonderful World (Emufucka Remix)', jaTitle: 'ゆず「ワンダフルワールド (Emufucka Remix)」',
    date: yuzu.date,
    description: 'EMUFUCKA’s remix of “Wonderful World” closes NININ SANKYAKU YUZU MEGA MIX, a limited-edition 12-inch recorded live at Yokohama Stadium in August 2015.',
    jaDescription: 'ゆずの「ワンダフルワールド」をEMUFUCKAがリミックス。2015年9月30日発売の限定12インチ盤『NININ SANKYAKU YUZU MEGA MIX』のB面2曲目に収録された。',
    note: 'For their shows at Yokohama Stadium on 15 and 16 August 2015, Japanese duo Yuzu teamed up with the creative collective Shibu House on a seven-song medley. The live recording came out on vinyl the following month. On side B, Mikeneko Homeless’s remix of “向日葵ガ咲ク時” leads into EMUFUCKA’s take on “ワンダフルワールド” (“Wonderful World”).',
    jaNote: '2015年8月15日、16日の「ゆず 弾き語りライブ 2015 二人参客 in 横浜スタジアム」で、ゆずはクリエイター集団・渋家とともに「柚渋メドレー」を披露した。本作はその全7曲を収めたライブ盤。B面の2曲は「向日葵ガ咲ク時」と「ワンダフルワールド」。リミックスはそれぞれ三毛猫ホームレスとEMUFUCKAが手がけた。',
    links: [[yuzu.url, 'Track list on Yuzu’s official site', 'ゆず公式サイトで収録曲を見る'],
      [yuzu.credit, 'Remix credit at Hifumi', '株式会社一二三の制作実績'],
      ['https://www.cdjapan.co.jp/product/SNJC-38901', 'Remix credits on CDJapan', 'CDJapanでリミキサーを確認する']],
    related: ['cocofucka', 'casper']
  },
  {
    slug: 'island', id: 6195115, title: 'Island', type: 'EP', label: 'Fremdtunes', date: '2014-10-20',
    tracks: ['Mist', '10000', 'Flowers', 'Reflection'],
    description: 'EMUFUCKA pairs soulful melodies with trap beats on Island, a four-track EP released by Dutch label Fremdtunes in October 2014.',
    jaDescription: 'ソウルフルなメロディーにトラップのビートを重ねたEMUFUCKAのEP『Island』。2014年10月にオランダのレーベル、Fremdtunesからリリースされた。',
    note: 'The first three tracks, “Mist,” “10000,” and “Flowers,” each run under three minutes. The closing track, “Reflection,” stretches out to 4:11. EMUFUCKA wrote and produced all four tracks. Mister Adam designed the cover, and Budy Mokoginta mastered the EP.',
    jaNote: '「Mist」「10000」「Flowers」はいずれも3分足らず。そこから4分11秒の「Reflection」へと続く。EMUFUCKAが全曲の作曲とプロデュースを手がけ、Mister Adamがジャケットを、Budy Mokogintaがマスタリングを担当した。',
    links: [fremd('island')], related: ['retrace', 'planar-rift']
  },
  {
    slug: 'casper', id: 5676849, title: 'Casper EP', type: 'EP', label: 'Rub-A-Duck', date: '2014-04-21',
    tracks: ['Cavern', 'Planet', 'Planet (Tokyo Hands Remix)', 'Castle', 'Castle (Deech Remix)'],
    description: '“Cavern” opens EMUFUCKA’s Casper EP. Tokyo Hands remixes “Planet” and Deech remixes “Castle” on this five-track release from Rub-A-Duck.',
    jaDescription: '「Cavern」で幕を開けるEMUFUCKAの『Casper EP』。オリジナル3曲にTokyo HandsとDeechのリミックスを加え、2014年4月にRub-A-Duckから発表した。',
    note: 'Red Bull Music Academy included “Cavern” on its January 2014 compilation Various Assets – Not For Sale. On Casper EP, released that April, “Planet” and “Castle” each lead straight into their respective remixes. Dazed and AllSaints made the “Castle” video for the Tokyo installment of New Music Cities.',
    jaNote: '「Cavern」は、2014年1月に発表されたRed Bull Music Academyのコンピレーション『Various Assets – Not For Sale』にも収録されている。本作では「Planet」の原曲にTokyo Handsのリミックスが、「Castle」の原曲にDeechのリミックスが続く。DazedとAllSaintsは、東京の音楽シーンを追った映像企画「New Music Cities」の一環で「Castle」のミュージックビデオを制作した。',
    links: [['/video/', 'Watch the “Castle” music video', '「Castle」のミュージックビデオを見る'], ['/rbma/new-york-2013/', '“Cavern” at RBMA New York', 'ニューヨークでの「Cavern」制作の背景'], labelTracks],
    related: ['balthasar', 'melchior', 'rebirth']
  },
  {
    slug: 'balthasar', id: 5562300, title: 'Balthasar', type: 'EP', label: 'Rub-A-Duck', date: '2014-03-31',
    tracks: ['Shadows', 'Purge', 'Strip', 'Strip (Seapoint Remix)'],
    description: 'Seapoint remixes “Strip” on Balthasar, the second of three EPs EMUFUCKA released on Rub-A-Duck between February and April 2014.',
    jaDescription: '2014年3月リリースの『Balthasar』は、EMUFUCKAがRub-A-Duckから3か月連続で発表したEPの第2弾。Seapointが「Strip」をリミックスした。',
    note: 'After “Shadows” and “Purge,” the two versions of “Strip” play back to back. Beatport lists both in C minor, with the original at 140 BPM and Seapoint’s remix at 70 BPM.',
    jaNote: '「Shadows」「Purge」のあとに「Strip」の原曲とリミックスが並ぶ。Beatportによると、キーはともにハ短調。テンポは原曲が140 BPM、Seapointのリミックスが70 BPMだ。',
    links: [labelTracks], related: ['melchior', 'casper']
  },
  {
    slug: 'melchior', id: 5455985, title: 'Melchior', type: 'EP', label: 'Rub-A-Duck', date: '2014-02-24',
    tracks: ['Kings', 'Porygon', 'Porygon (King Henry Remix)'],
    description: 'Melchior kicked off a run of three EPs EMUFUCKA released on Rub-A-Duck in early 2014. King Henry remixes “Porygon” on the closing track.',
    jaDescription: '2014年2月、EMUFUCKAは『Melchior』を皮切りに、Rub-A-Duckから3か月連続でEPを発表した。第1弾にはKing Henryがリミキサーとして参加している。',
    note: '“Kings” sets the pace at 150 BPM. Both versions of “Porygon” settle at 140 BPM, with King Henry’s remix running nearly a minute longer than the original. Balthasar followed in March and Casper EP in April.',
    jaNote: '150 BPMの「Kings」から、140 BPMの「Porygon」へ。King Henryは「Porygon」のテンポを保ったまま、原曲より1分近く長いリミックスに仕上げた。3月には『Balthasar』、4月には『Casper EP』が続いた。',
    links: [labelTracks], related: ['balthasar', 'casper']
  },
  {
    slug: 'quark-4', id: 4415274, title: 'Quark/4', type: 'EP', label: 'Loveless Records', date: '2013-03-25',
    tracks: ['12 Knights', 'Xanadu', "Urza’s Rage", 'Fairy Dance', '12 Knights (mmmmmm Remix)', 'Xanadu (Submerse Remix)', 'Voodoo (Dnte Remix)'],
    description: 'EMUFUCKA’s Quark/4 brings together four originals and three remixes by mmmmmm, Submerse, and Dnte. Loveless Records released the EP in March 2013.',
    jaDescription: '2013年3月にLoveless RecordsからリリースされたEMUFUCKAのEP『Quark/4』。オリジナル4曲とリミックス3曲の計7曲を収録した。',
    note: 'The opening pair returns in the same order after “Fairy Dance.” First comes mmmmmm’s remix of “12 Knights,” then Submerse’s take on “Xanadu.” Dnte closes the EP with a remix of “Voodoo.” Seven years later, EMUFUCKA included “12 Knights” on Xosmos.',
    jaNote: '「Fairy Dance」のあと、冒頭の2曲がリミックスで再び登場する。mmmmmmが「12 Knights」を、Submerseが「Xanadu」を手がけ、Dnteによる「Voodoo」のリミックスで幕を閉じる。「12 Knights」は7年後のアルバム『Xosmos』にも収録された。',
    links: [['https://www.discogs.com/release/4415274-Emufucka-Quark4', 'Quark/4 on Discogs', 'Discogsで『Quark/4』の収録情報を見る']],
    related: ['xosmos', 'retrace']
  },
  {
    slug: 'cocofucka', id: 4121270, title: 'Cocofucka', type: 'Single', label: 'Fremdtunes', date: '2012-12-03', vinyl: true,
    tracks: ["Hyperion (Coco’s Trap Drama Edit)", 'Coco Slang (Emufucka Remix)'],
    description: 'EMUFUCKA and Coco Bryce trade remixes on Cocofucka, a 2012 single from Fremdtunes. The label pressed just 100 copies on 7-inch vinyl, each with a hand-sprayed sleeve.',
    jaDescription: 'EMUFUCKAとCoco Bryceが互いの楽曲をリミックスした『Cocofucka』。2012年にFremdtunesから発売された100枚限定の7インチ盤で、ジャケットは1枚ずつスプレーでペイントされている。',
    note: 'On side A, Coco Bryce adds a trap beat to “Hyperion,” a track from EMUFUCKA’s Retrace. On the flip, EMUFUCKA remixes “Coco Slang” by Coco Bryce and New Slang, who record together under the same name. The digital edition adds a jungle VIP remix of “Hyperion” by Coco Bryce and an instrumental version of EMUFUCKA’s remix.',
    jaNote: 'A面では、Coco BryceがEMUFUCKAの『Retrace』収録曲「Hyperion」にトラップのビートを重ねた。B面では、Coco BryceとNew Slangのユニット、Coco Slangの「Coco Slang」をEMUFUCKAがリミックスした。配信版には「Hyperion」をジャングルに仕立てたCoco BryceのVIPリミックスと、B面のインスト版も加わる。',
    links: [fremd('cocofucka')], related: ['retrace', 'yuzu-remix']
  },
  {
    slug: 'retrace', id: 4124646, catalog: 'FR2012-10', title: 'Retrace', type: 'Album', label: 'Fremdtunes', date: '2012-09-24',
    tracks: ['Time Wizard', "Can’t Nobody Step to Him (feat. Count Bass D)", 'Orbit Unlimited', 'Hyperion', 'Paths to Otherwhere',
      'Time Wizard (Quarta 330 Remix)', 'Orbit Unlimited (My Dry Wet Mess Remix)', 'Hyperion (Coco’s Trap Drama Edit)',
      'Paths to Otherwhere (Jazzo & Melodiesinfonie Remix)', 'Ryvius'],
    description: 'Questions about time, space, and the fate of the universe inspired Retrace, EMUFUCKA’s 2012 mini-album for Fremdtunes. Count Bass D and four guest remixers join him on the ten-track record.',
    jaDescription: '宇宙の行く末や時間と空間の関係に着想を得た、EMUFUCKAのミニアルバム『Retrace』。Count Bass Dと4組のリミキサーを迎えた全10曲。2012年にFremdtunesからリリースされた。',
    note: 'On “Can’t Nobody Step to Him,” Count Bass D’s quiet delivery plays against a heavy hip-hop beat. Quarta 330, My Dry Wet Mess, Coco Bryce, and Jazzo & Melodiesinfonie each remix a track from the first half of the album. “Ryvius” closes the set. Mister Adam designed the cover.',
    jaNote: '2曲目の「Can’t Nobody Step to Him」では、重いヒップホップのビートを背に、Count Bass Dが静かに言葉を紡ぐ。後半にはQuarta 330、My Dry Wet Mess、Coco Bryce、Jazzo & Melodiesinfonieによるリミックスが続き、EMUFUCKAの「Ryvius」で幕を閉じる。ジャケットはMister Adamが手がけた。',
    links: [fremd('retrace')], related: ['cocofucka', 'planar-rift', 'island']
  },
  {
    slug: 'planar-rift', id: 4124733, title: 'Planar Rift', type: 'EP', label: 'Fremdtunes', date: '2012-03-22',
    tracks: ['Paradigm City', 'Ghost of a Rose', 'Paradigm City (St. Andrew Remix)', 'Ghost of a Rose (DZA Remix)'],
    description: 'EMUFUCKA made his Fremdtunes debut in March 2012 with Planar Rift, an EP that pairs two originals with remixes by St. Andrew and DZA.',
    jaDescription: 'EMUFUCKAが2012年3月にオランダのレーベル、Fremdtunesから初めて発表したEP『Planar Rift』。オリジナル2曲と、St. Andrew、DZAによるリミックスを収めた。',
    note: 'Los Angeles producer St. Andrew stretches “Paradigm City” from about two and a half minutes to just over seven. Moscow’s DZA reworks “Ghost of a Rose,” bringing the EP to a close. Six months later, EMUFUCKA returned to the label with Retrace.',
    jaNote: '約2分半の「Paradigm City」を、ロサンゼルスのプロデューサー、St. Andrewが7分を超えるトラックに作り替えた。もう1曲の「Ghost of a Rose」をリミックスしたのはモスクワのDZA。半年後、EMUFUCKAは同じレーベルから『Retrace』を発表した。',
    links: [fremd('planar-rift')], related: ['retrace', 'select-ep']
  },
  {
    slug: 'select-ep', id: 2813807, title: 'Select EP', type: 'EP', label: 'Citywurl', date: '2011-03-01',
    tracks: ['Brain Machine', 'Inherit the Stars', 'The Heater (feat. Tableek)', "Lovin’ You", 'Galactic Soul (feat. Mizube)', 'August (feat. Count Bass D)'],
    description: 'EMUFUCKA’s Select EP features guest appearances by Tableek, Mizube, and Count Bass D. Brussels label Citywurl released the six-track EP in 2011.',
    jaDescription: 'EMUFUCKAが2011年にブリュッセルのレーベル、Citywurlから発表した『Select EP』。全6曲のうち3曲に、それぞれTableek、Mizube、Count Bass Dを迎えた。',
    note: 'Tableek of Maspyke says EMUFUCKA’s beat inspired him to write his part on “The Heater.” Mizube appears on “Galactic Soul,” and Count Bass D closes the EP with “August.” In 2020, EMUFUCKA revisited four tracks on Xosmos, including “The Heater” and “Galactic Soul.”',
    jaNote: 'MaspykeのTableekは、EMUFUCKAのビートに触発されて「The Heater」のリリックを書いたと語っている。5曲目の「Galactic Soul」にはMizubeが、最後の「August」にはCount Bass Dが参加。「The Heater」と「Galactic Soul」を含む4曲は、9年後のアルバム『Xosmos』にも収録された。',
    links: [['https://citywurl.bandcamp.com/album/select-ep', 'Listen on Bandcamp', 'CitywurlのBandcampで聴く']], related: ['xosmos', 'retrace']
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
       [t('Album', '収録作品'), yuzu.album], [t('Catalog number', '品番'), yuzu.catalog], [t('Track', '曲順'), yuzu.position]]
    : [[t('Artist', 'アーティスト'), slug === 'cocofucka' ? 'Coco Bryce & EMUFUCKA' : 'EMUFUCKA'],
       [t('Label', 'レーベル'), record.label]];
  if (record.catalog) fields.push([t('Catalog number', '品番'), record.catalog]);
  const dateLabel = vinyl ? t('7-inch release', '7インチ盤発売日') : slug === 'yuzu-remix'
    ? t('12-inch release', '12インチ盤発売日') : t('Digital release', '配信開始日');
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
    '<h2>' + (slug === 'yuzu-remix' ? t('About the remix', 'リミックスについて') : t('About the release', '作品について')) + '</h2>',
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
