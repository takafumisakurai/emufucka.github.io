// Stage times use the venue's local offset. A festival's dates belong to
// superEvent, separate from the artist's own slot on the published schedule.
const site = 'https://www.emufucka.com';
const artist = { '@type': 'Person', '@id': site + '/#artist', name: 'EMUFUCKA' };
const photo = '/image/live-documents/';
const sonarPhoto = photo + 'rbma-live-multiple-exposure.jpg';
const studioPhoto = photo + 'rbma-nyc-2013-studio-workstation.jpg';
const pierPhoto = photo + 'rbma-nyc-2013-do-over.jpg';
const audio = {
  sonar: 'https://soundcloud.com/emufucka/sonar-sessions-2014-red-bull-music-academy-radio',
  austin: 'https://soundcloud.com/emufucka/live-set-sxsw-music-festival-19-mar-2016',
  pier: 'https://soundcloud.com/emufucka/red-bull-music-academy-2013-live-at-the-do-over-in-nyc'
};
const sources = {
  sonar: 'https://sonar.es/en/about/previous-editions/2014',
  friday: 'https://ra.co/events/595864',
  wired: 'https://wired.jp/2014/06/29/sonar-rbma/',
  vRox: 'https://schedule.sxsw.com/2016/events/event_MS33871',
  photos: 'https://hearnebraska.org/feature/friday-saturday-coverage-sxsw-2016/',
  ultra: 'https://prtimes.jp/main/html/rd/p/000000002.000009678.html',
  lineup: 'https://futuregroove.jp/iloud/gigs/ultra_japan_201420149/',
  radio: 'https://clubberia.com/ja/news/4629-ULTRA-JAPAN/',
  academy: 'https://www.redbullmusicacademy.com/about/projects/newyork2013/',
  alumni: 'https://www.redbullmusicacademy.com/alumni/',
  dates: 'https://daily.redbullmusicacademy.com/2013/02/rbma-nyc-2013-events-announcement/',
  studios: 'https://daily.redbullmusicacademy.com/2013/05/nyc-academy-building/',
  assets: 'https://rbma.bandcamp.com/album/various-assets-not-for-sale-red-bull-music-academy-new-york-2013',
  cavern: 'https://rbma.bandcamp.com/track/emufucka-cavern',
  tokyoria: 'https://rbma.bandcamp.com/track/emufucka-trancemicsoul-tokyoria',
  doOver: 'https://ra.co/events/459141'
};

function venue(name, addressLocality, addressCountry, details = {}) {
  return { '@type': 'Place', name, address: {
    '@type': 'PostalAddress', addressLocality, addressCountry, ...details
  } };
}

function festival(name, startDate, endDate) {
  return { '@type': 'Festival', name, startDate, endDate };
}

function feature({ slug, title, jaTitle, description, jaDescription, body, jaBody, event }) {
  const url = site + '/' + slug + '/';
  const identity = { '@id': url + '#event', ...event };
  return {
    slug, title, jaTitle, description, jaDescription, body, jaBody,
    structured: { ...identity, description, url },
    jaStructured: { ...identity, description: jaDescription, url: site + '/ja/' + slug + '/' }
  };
}

const sonar = feature({
  slug: 'live/sonar-2014',
  title: 'Sónar Barcelona 2014',
  jaTitle: 'Sónar Barcelona 2014',
  description: 'On 13 June 2014, EMUFUCKA played SónarDôme at Fira Montjuïc on his first trip to Barcelona. RBMA Radio recorded the set for Sónar Sessions.',
  jaDescription: '2014年6月13日、EMUFUCKAは初めて訪れたバルセロナでSónarに出演した。会場はフィラ・モンジュイックのSónarDôme。ライブの模様はRBMA Radioが収録した。',
  event: {
    '@type': 'MusicEvent', name: 'EMUFUCKA live at SónarDôme 2014',
    startDate: '2014-06-13T13:30:00+02:00', performer: artist,
    location: venue('SónarDôme, Fira Montjuïc', 'Barcelona', 'ES', {
      streetAddress: 'Avinguda Rius i Taulet, s/n', postalCode: '08004'
    }),
    superEvent: festival('Sónar Barcelona 2014', '2014-06-12', '2014-06-14'),
    image: site + sonarPhoto
  },
  body: `
    <figure>
      <img src="${sonarPhoto}" width="1200" height="800" alt="Multiple exposure of EMUFUCKA performing under violet light at SónarDôme">
      <figcaption>Sónar by Day, Barcelona · Photo by Ariel Martini / I Hate Flash</figcaption>
    </figure>
    <h2>Friday at SónarDôme</h2>
    <p><a href="${sources.sonar}">Sónar’s 21st edition</a> ran from 12 to 14 June. Red Bull Music Academy curated the SónarDôme lineup for Sónar by Day, the festival’s daytime program.</p>
    <p>EMUFUCKA played at 1:30 p.m. on Friday, between Sau Poler and Jameszoo. Trancemicsoul took the same stage <a href="${sources.friday}">later that afternoon</a>. A year earlier, EMUFUCKA and Trancemicsoul had recorded “Tokyoria” together at the <a href="/rbma/new-york-2013/">Academy in New York</a>.</p>
    <h2>Sónar Sessions and the WIRED report</h2>
    <p>For <a href="${sources.wired}">WIRED Japan</a> writer Hajime Ishizaka, the sheer force of EMUFUCKA’s set recalled a Japanese monster movie. His report traces EMUFUCKA’s roots as a beatmaker to a local record shop where he first heard Madlib and J Dilla. After the show, EMUFUCKA told Ishizaka that the Academy had given him confidence in the music he was making.</p>
    <p>Listen to the set on <a href="${audio.sonar}">SoundCloud</a> or in the <a href="/audio/">audio archive</a>.</p>
    <p><a href="/photos/">Photos from Barcelona</a> · <a href="/live/ultra-japan-2014/">ULTRA JAPAN in Tokyo, September 2014</a></p>`,
  jaBody: `
    <figure>
      <img src="${sonarPhoto}" width="1200" height="800" alt="SónarDômeで紫の照明を浴びて演奏するEMUFUCKAの多重露光写真">
      <figcaption>Sónar by Day（バルセロナ）　撮影　Ariel Martini / I Hate Flash</figcaption>
    </figure>
    <h2>金曜の午後、SónarDômeで</h2>
    <p><a href="${sources.sonar}">第21回のSónar</a>は6月12日から14日までの3日間。昼の部「Sónar by Day」では、Red Bull Music Academy（RBMA）がSónarDômeのブッキングを手がけた。</p>
    <p>金曜の13時30分、Sau Polerに続いてEMUFUCKAが登場し、その後をJameszooが引き継いだ。<a href="${sources.friday}">この日の午後</a>にはTrancemicsoulも同じステージに立った。EMUFUCKAとTrancemicsoulは前年、<a href="/ja/rbma/new-york-2013/">RBMAニューヨーク校</a>で「Tokyoria」を共作している。</p>
    <h2>『WIRED』の現地レポートとライブ音源</h2>
    <p><a href="${sources.wired}">『WIRED』日本版</a>の記者は、EMUFUCKAのライブを聴いて日本の怪獣映画を思い浮かべたという。記事は、EMUFUCKAが地元の小さなレコード店でMadlibやJ Dillaのビートに出会った頃までさかのぼる。終演後の取材で本人は、RBMAに参加して自分の音楽に自信を持てるようになったと語った。</p>
    <p>当日のライブ音源「Sónar Sessions 2014」は、<a href="${audio.sonar}">SoundCloud</a>と<a href="/ja/audio/">音源アーカイブ</a>で聴ける。</p>
    <p><a href="/ja/photos/">バルセロナの公演写真</a> · <a href="/ja/live/ultra-japan-2014/">同年9月のULTRA JAPAN</a></p>`
});

const sxsw = feature({
  slug: 'live/sxsw-2016',
  title: 'SXSW Music Festival 2016',
  jaTitle: 'SXSW 2016 オースティン公演',
  description: 'On 19 March 2016, EMUFUCKA played a live set at the V-ROX showcase at South by Southwest in Austin, Texas.',
  jaDescription: '2016年3月19日、EMUFUCKAは米テキサス州オースティンで開かれたSouth by Southwest（SXSW）に出演。V-ROXのショーケースでライブを披露した。',
  event: {
    '@type': 'MusicEvent', name: 'EMUFUCKA at the V-ROX showcase, SXSW 2016',
    startDate: '2016-03-19T22:00:00-05:00', performer: artist,
    location: venue('Maggie Mae’s Gibson Room', 'Austin', 'US', {
      streetAddress: '512 Trinity St', addressRegion: 'TX'
    }),
    superEvent: festival('SXSW Music Festival 2016', '2016-03-15', '2016-03-20')
  },
  body: `
    <h2>From Vladivostok to Austin</h2>
    <p>EMUFUCKA played the V-ROX festival in Vladivostok twice, in <a href="/live/">2013 and 2015</a>. The following spring, Russian rock band Mumiy Troll brought the festival’s showcase to Maggie Mae’s Gibson Room at 512 Trinity Street in Austin.</p>
    <h2>Saturday night at the Gibson Room</h2>
    <p>EMUFUCKA took the stage at 10 p.m., between Mumiy Troll and Vietnamese rapper Suboi.</p>
    <p>Selected start times from the <a href="${sources.vRox}">SXSW schedule</a> (Austin time)</p>
    <dl><dt>21:00</dt><dd>Mumiy Troll</dd><dt>22:00</dt><dd><strong>EMUFUCKA</strong></dd><dt>23:00</dt><dd>Suboi</dd></dl>
    <h2>Live recording and photos</h2>
    <p>Listen to <a href="${audio.austin}">the Austin set on SoundCloud</a>. <a href="${sources.photos}">Hear Nebraska’s SXSW photo diary</a> features two shots of EMUFUCKA onstage at Maggie Mae’s.</p>
    <p>The <a href="/audio/">audio archive</a> also features his set at <a href="/live/sonar-2014/">Sónar in Barcelona</a> two years earlier.</p>`,
  jaBody: `
    <h2>ウラジオストクからオースティンへ</h2>
    <p>EMUFUCKAは<a href="/ja/live/">2013年と2015年</a>の2度、ウラジオストクの音楽フェスティバル「V-ROX」に出演している。2016年春、ロシアのロックバンド、Mumiy TrollがV-ROXのショーケースをオースティンで開催。会場はトリニティ通り512番地のMaggie Mae’s Gibson Roomだった。</p>
    <h2>3月19日（土）の出演順</h2>
    <p>夜10時、Mumiy Trollに続いてEMUFUCKAが登場。次にステージに立ったのはベトナムのラッパー、Suboiだ。</p>
    <p><a href="${sources.vRox}">SXSW公式タイムテーブル</a>より抜粋（現地時間）</p>
    <dl><dt>21:00</dt><dd>Mumiy Troll</dd><dt>22:00</dt><dd><strong>EMUFUCKA</strong></dd><dt>23:00</dt><dd>Suboi</dd></dl>
    <h2>ライブ音源と写真</h2>
    <p>当日のライブ音源は<a href="${audio.austin}">SoundCloud</a>で聴ける。米音楽メディア<a href="${sources.photos}">Hear Nebraskaのフォトレポート</a>には、Maggie Mae’sで演奏するEMUFUCKAの写真が2点掲載された。</p>
    <p><a href="/ja/audio/">音源アーカイブ</a>では、オースティン公演と2年前の<a href="/ja/live/sonar-2014/">Sónarでのライブ</a>を聴き比べられる。</p>`
});

const ultra = feature({
  slug: 'live/ultra-japan-2014',
  title: 'ULTRA JAPAN 2014',
  jaTitle: 'ULTRA JAPAN 2014 お台場公演',
  description: 'On 27 September 2014, EMUFUCKA played a 40-minute set on the UMF RADIO stage as the first ULTRA JAPAN got underway in Tokyo.',
  jaDescription: '2014年9月27日、東京・お台場で第1回ULTRA JAPANが開幕。EMUFUCKAはUMF RADIOステージで40分間のセットを披露した。',
  event: {
    '@type': 'MusicEvent', name: 'EMUFUCKA at ULTRA JAPAN 2014 — UMF RADIO',
    startDate: '2014-09-27T13:00:00+09:00', endDate: '2014-09-27T13:40:00+09:00',
    performer: artist, location: venue('UMF RADIO, Tokyo Odaiba Ultra Park', 'Tokyo', 'JP'),
    superEvent: festival('ULTRA JAPAN 2014', '2014-09-27', '2014-09-28')
  },
  body: `
    <h2>Three stages in Odaiba</h2>
    <p><a href="${sources.ultra}">ULTRA JAPAN</a> ran for two days, 27 and 28 September, at Tokyo Odaiba Ultra Park on Tokyo Bay. UMF RADIO was one of three stages, alongside the Main Stage and Ultra Worldwide Arena.</p>
    <h2>Saturday at UMF RADIO</h2>
    <p>EMUFUCKA joined the <a href="${sources.lineup}">lineup</a> alongside DJ SOULJAH, SONPUB and TeddyLoid. All four played UMF RADIO on Saturday afternoon. EMUFUCKA went on at 1 p.m. between BUGLOUD and KENSHU.</p>
    <p>Selected set times from <a href="${sources.radio}">Clubberia</a> (Tokyo time)</p>
    <dl><dt>12:20–13:00</dt><dd>BUGLOUD</dd><dt>13:00–13:40</dt><dd><strong>EMUFUCKA</strong></dd><dt>13:40–14:20</dt><dd>KENSHU</dd></dl>
    <h2>More from 2014</h2>
    <p>Watch EMUFUCKA’s <a href="/video/">DJ set for Red Bull Music Academy at YouTube Space Tokyo</a> or listen to his <a href="/live/sonar-2014/">June performance at Sónar in Barcelona</a>.</p>`,
  jaBody: `
    <h2>お台場に3つのステージ</h2>
    <p><a href="${sources.ultra}">ULTRA JAPAN</a>の会期は9月27日と28日の2日間。会場のTOKYO ODAIBA ULTRA PARKには、メインステージ、ULTRA WORLDWIDE ARENA、UMF RADIOの3つのステージが設けられた。</p>
    <h2>9月27日（土）のUMF RADIO</h2>
    <p>BUGLOUDに続き、13時にEMUFUCKAが登場。40分のセットを終えると、KENSHUがステージを引き継いだ。この日の午後には、EMUFUCKAとともに<a href="${sources.lineup}">追加出演が発表された</a>DJ SOULJAH、SONPUB、TeddyLoidも同じステージに立った。</p>
    <p><a href="${sources.radio}">クラベリア掲載のタイムテーブル</a>より抜粋（日本時間）</p>
    <dl><dt>12:20–13:00</dt><dd>BUGLOUD</dd><dt>13:00–13:40</dt><dd><strong>EMUFUCKA</strong></dd><dt>13:40–14:20</dt><dd>KENSHU</dd></dl>
    <h2>2014年の映像と音源</h2>
    <p><a href="/ja/video/">RBMA TokyoのDJセット映像（YouTube Space Tokyo）</a> · <a href="/ja/live/sonar-2014/">Sónarのライブ音源（6月、バルセロナ）</a></p>`
});

const rbma = feature({
  slug: 'rbma/new-york-2013',
  title: 'Red Bull Music Academy New York 2013',
  jaTitle: 'Red Bull Music Academy 2013 ニューヨーク校',
  description: 'In the spring of 2013, EMUFUCKA traveled from Tokyo to New York for Red Bull Music Academy. He recorded two tracks in Chelsea and played The Do-Over at Pier 17.',
  jaDescription: '2013年春、EMUFUCKAはレッドブル・ミュージック・アカデミー（RBMA）ニューヨーク校に参加。チェルシーのスタジオで2曲を制作し、ピア17の野外パーティー「The Do-Over」に出演した。',
  event: {
    '@type': 'EducationEvent', name: 'Red Bull Music Academy New York 2013',
    startDate: '2013-04-28', endDate: '2013-05-31', attendee: artist,
    location: venue('Monahan Express Company Building', 'New York', 'US', {
      streetAddress: '18th Street', addressRegion: 'NY'
    }),
    image: site + studioPhoto, organizer: { '@type': 'Organization', name: 'Red Bull Music Academy', url: sources.academy },
    subEvent: {
      '@type': 'MusicEvent', name: 'The Do-Over — A Red Bull Music Academy Special',
      startDate: '2013-05-26', performer: artist, image: site + pierPhoto,
      location: venue('Beekman Beer Garden Beach Club', 'New York', 'US', {
        streetAddress: '89 South St', addressRegion: 'NY', postalCode: '10038'
      })
    }
  },
  body: `
    <h2>Nine studios on 18th Street</h2>
    <p>From 28 April to 31 May, Manhattan hosted the <a href="${sources.dates}">15th edition of the Academy</a>. <a href="${sources.alumni}">EMUFUCKA</a> was one of <a href="${sources.academy}">62 participants</a>.</p>
    <p>At the <a href="${sources.studios}">Monahan Express Company Building</a> in Chelsea, architect Jeffrey Inaba redesigned four floors to house nine recording studios, a lecture hall and the RBMA Radio studio.</p>
    <figure>
      <img src="${studioPhoto}" width="1600" height="1066" alt="EMUFUCKA working at a studio console in Manhattan">
      <figcaption>Red Bull Music Academy, New York · Photo by Anthony Blasko / Red Bull Content Pool</figcaption>
    </figure>
    <h2>Two tracks from the New York sessions</h2>
    <p>EMUFUCKA recorded “Cavern” solo and teamed up with Trancemicsoul for “Tokyoria.” Both appear on the <a href="${sources.assets}">Bandcamp edition of <cite>Various Assets – Not For Sale</cite></a>, the Academy’s compilation of music from the New York sessions.</p>
    <ol start="11">
      <li><a href="${sources.cavern}">Cavern</a> — EMUFUCKA · 4:27</li>
      <li value="16"><a href="${sources.tokyoria}">Tokyoria</a> — EMUFUCKA &amp; Trancemicsoul · 2:57</li>
    </ol>
    <h2>The Do-Over at Pier 17</h2>
    <p>On 26 May, EMUFUCKA and Trancemicsoul shared the bill at <a href="${sources.doOver}">The Do-Over</a>. The outdoor party took place at Beekman Beer Garden Beach Club in Manhattan’s South Street Seaport. Listen to EMUFUCKA’s live set on <a href="${audio.pier}">SoundCloud</a> or in the <a href="/audio/">audio archive</a>.</p>
    <figure>
      <img src="${pierPhoto}" width="1600" height="1066" loading="lazy" alt="EMUFUCKA at the outdoor radio booth for The Do-Over in New York">
      <figcaption>The Do-Over, 26 May 2013 · Photo by Anthony Blasko / Red Bull Content Pool</figcaption>
    </figure>
    <p><a href="/photos/">Photos from New York</a> · <a href="/discography/#various-assets">Recording credits</a> · <a href="/live/sonar-2014/">The Academy stage at Sónar 2014</a></p>`,
  jaBody: `
    <h2>マンハッタン18丁目の9つのスタジオ</h2>
    <p>4月28日から5月31日まで開かれた<a href="${sources.dates}">第15回RBMA</a>には、東京から参加した<a href="${sources.alumni}">EMUFUCKA</a>を含む<a href="${sources.academy}">62人</a>が集まった。</p>
    <p>会場はチェルシー地区の<a href="${sources.studios}">モナハン・エクスプレス・カンパニー・ビル</a>。建築家のジェフリー・イナバが4フロアを改装し、9つの録音スタジオと講堂、RBMA Radioのスタジオを設けた。</p>
    <figure>
      <img src="${studioPhoto}" width="1600" height="1066" alt="マンハッタンのスタジオで機材に向かうEMUFUCKA">
      <figcaption>RBMAニューヨーク校　撮影　Anthony Blasko / Red Bull Content Pool</figcaption>
    </figure>
    <h2>ニューヨークで生まれた2曲</h2>
    <p>EMUFUCKAは「Cavern」をソロで制作し、「Tokyoria」ではTrancemicsoulと組んだ。RBMAのコンピレーション<a href="${sources.assets}">『Various Assets – Not For Sale』のBandcamp版</a>では、11曲目と16曲目にそれぞれ収録されている。</p>
    <ol start="11">
      <li><a href="${sources.cavern}">Cavern</a> — EMUFUCKA · 4分27秒</li>
      <li value="16"><a href="${sources.tokyoria}">Tokyoria</a> — EMUFUCKA &amp; Trancemicsoul · 2分57秒</li>
    </ol>
    <h2>ピア17の野外パーティー「The Do-Over」</h2>
    <p>5月26日、EMUFUCKAはサウス・ストリート・シーポートのBeekman Beer Garden Beach Clubでライブを披露した。<a href="${sources.doOver}">The Do-Over</a>には、共作相手のTrancemicsoulも出演。EMUFUCKAのライブは<a href="${audio.pier}">SoundCloud</a>と<a href="/ja/audio/">音源アーカイブ</a>で聴ける。</p>
    <figure>
      <img src="${pierPhoto}" width="1600" height="1066" loading="lazy" alt="ニューヨークの「The Do-Over」で屋外のブースに立つEMUFUCKA">
      <figcaption>The Do-Over（2013年5月26日）　撮影　Anthony Blasko / Red Bull Content Pool</figcaption>
    </figure>
    <p><a href="/ja/photos/">ニューヨークでの写真</a> · <a href="/ja/discography/#various-assets">制作クレジット</a> · <a href="/ja/live/sonar-2014/">翌年のSónar公演</a></p>`
});

export const eventPages = [sonar, sxsw, ultra, rbma];
