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
  description: 'EMUFUCKA played a live set on the SónarDôme stage at Fira Montjuïc in Barcelona on Friday, 13 June 2014. Listen to the RBMA Radio recording and read the interview from the festival.',
  jaDescription: '2014年6月13日、EMUFUCKAはスペイン・バルセロナのSónarに出演。フィラ・モンジュイックのSónarDômeで披露したライブの音源と、終演後のインタビューを紹介します。',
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
      <figcaption>Sónar by Day, Barcelona · Ariel Martini / I Hate Flash</figcaption>
    </figure>
    <h2>Friday at SónarDôme</h2>
    <p>EMUFUCKA took the Red Bull Music Academy stage at 13:30, between Sau Poler and Jameszoo. Further down the <a href="${sources.friday}">Friday timetable</a> was a familiar name. Trancemicsoul, who had recorded “Tokyoria” with EMUFUCKA in <a href="/rbma/new-york-2013/">New York the previous year</a>, played the same stage that afternoon.</p>
    <p>The set was part of Sónar by Day. The <a href="${sources.sonar}">festival archive</a> lists the daytime venues and the complete programme for the 21st edition, held from 12 to 14 June.</p>
    <h2>On tape and in print</h2>
    <p><a href="${audio.sonar}">Listen to Sónar Sessions 2014 on SoundCloud</a> or play the set in the <a href="/audio/">audio archive</a>. In a conversation with <a href="${sources.wired}">WIRED Japan</a> after the show, EMUFUCKA traced his interest in beatmaking back to a record shop where he first heard Madlib and J Dilla.</p>
    <p><a href="/photos/">Browse the Barcelona photographs</a> · <a href="/live/ultra-japan-2014/">Next festival in Tokyo — ULTRA JAPAN</a></p>`,
  jaBody: `
    <figure>
      <img src="${sonarPhoto}" width="1200" height="800" alt="紫の照明の中、SónarDômeで演奏するEMUFUCKAを多重露光で捉えた写真">
      <figcaption>バルセロナ、Sónar by Day　撮影 Ariel Martini / I Hate Flash</figcaption>
    </figure>
    <h2>金曜の午後、SónarDômeで</h2>
    <p>Red Bull Music Academyが企画したステージで、EMUFUCKAの出番は13時30分。Sau Polerからバトンを受け取り、Jameszooへとつなぎました。<a href="${sources.friday}">金曜日のタイムテーブル</a>には、前年に<a href="/ja/rbma/new-york-2013/">ニューヨーク</a>で「Tokyoria」を共作したTrancemicsoulの名前もあります。ふたりはこの日、同じステージに立ちました。</p>
    <p>第21回の会期は6月12日から14日まで。EMUFUCKAが出演した昼の部「Sónar by Day」の会場と全出演者は、<a href="${sources.sonar}">Sónar公式アーカイブ</a>に掲載されています。</p>
    <h2>ライブ音源とインタビュー</h2>
    <p>RBMA Radioのライブ音源は<a href="${audio.sonar}">SoundCloudの「Sónar Sessions 2014」</a>と<a href="/ja/audio/">音源アーカイブ</a>で聴けます。終演後の<a href="${sources.wired}">WIRED日本版の取材</a>では、地元のレコード店でMadlibやJ Dillaのビートに出会った頃の話にも触れています。</p>
    <p><a href="/ja/photos/">バルセロナの公演写真</a> · <a href="/ja/live/ultra-japan-2014/">同年9月のULTRA JAPAN出演記録</a></p>`
});

const sxsw = feature({
  slug: 'live/sxsw-2016',
  title: 'SXSW Music Festival 2016',
  jaTitle: 'SXSW 2016 オースティン公演',
  description: 'EMUFUCKA performed at the V-ROX showcase at South by Southwest in Austin, Texas, on 19 March 2016. Hear the live recording from Maggie Mae’s Gibson Room.',
  jaDescription: '2016年3月19日、EMUFUCKAは米国テキサス州オースティンのSXSW音楽部門に出演。V-ROXによるショーケースのライブ音源と会場写真を紹介します。',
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
    <p>EMUFUCKA had played the V-ROX festival in Vladivostok in <a href="/live/">2013 and 2015</a>. In March 2016, the festival’s founders, Mumiy Troll, brought a V-ROX showcase to South by Southwest. On Saturday night the artists gathered at Maggie Mae’s Gibson Room, 512 Trinity Street.</p>
    <h2>The Gibson Room, Saturday night</h2>
    <p>The <a href="${sources.vRox}">SXSW schedule for the V-ROX showcase</a> placed EMUFUCKA between Mumiy Troll and Vietnamese rapper Suboi. These are the local start times in Austin.</p>
    <dl><dt>21:00</dt><dd>Mumiy Troll</dd><dt>22:00</dt><dd><strong>EMUFUCKA</strong></dd><dt>23:00</dt><dd>Suboi</dd></dl>
    <h2>Hear the set</h2>
    <p><a href="${audio.austin}">Play the 19 March live recording on SoundCloud</a>. For a view from the audience, <a href="${sources.photos}">Hear Nebraska’s SXSW photo diary</a> includes two photographs of EMUFUCKA at Maggie Mae’s.</p>
    <p>Compare the Austin set with the <a href="/live/sonar-2014/">2014 SónarDôme performance</a> in the <a href="/audio/">live recordings archive</a>.</p>`,
  jaBody: `
    <h2>ウラジオストクからオースティンへ</h2>
    <p>EMUFUCKAは<a href="/ja/live/">2013年と2015年</a>にウラジオストクの音楽フェスティバル「V-ROX」に出演しています。2016年3月、同フェスを立ち上げたバンド、Mumiy Trollが米国のSouth by Southwest（SXSW）でショーケースを開催。会場はトリニティ通り512番地のMaggie Mae’s Gibson Roomでした。</p>
    <h2>3月19日（土）の出演順</h2>
    <p><a href="${sources.vRox}">SXSW公式の出演スケジュール</a>によると、EMUFUCKAの出番はMumiy Trollとベトナムのラッパー、Suboiの間。以下はオースティン現地時間です。</p>
    <dl><dt>21:00</dt><dd>Mumiy Troll</dd><dt>22:00</dt><dd><strong>EMUFUCKA</strong></dd><dt>23:00</dt><dd>Suboi</dd></dl>
    <h2>当日のライブ音源と写真</h2>
    <p><a href="${audio.austin}">当日のライブ音源をSoundCloudで聴く</a>。米国の音楽メディア<a href="${sources.photos}">Hear Nebraskaのフォトレポート</a>には、Maggie Mae’sでのEMUFUCKAの演奏を捉えた写真が2点掲載されています。</p>
    <p><a href="/ja/audio/">音源アーカイブ</a>では、オースティン公演と2年前の<a href="/ja/live/sonar-2014/">SónarDôme公演</a>を聴き比べられます。</p>`
});

const ultra = feature({
  slug: 'live/ultra-japan-2014',
  title: 'ULTRA JAPAN 2014',
  jaTitle: 'ULTRA JAPAN 2014 お台場公演',
  description: 'On 27 September 2014, EMUFUCKA played the UMF RADIO stage at the first ULTRA JAPAN. The festival took place at Tokyo Odaiba Ultra Park on Tokyo Bay.',
  jaDescription: '日本初開催のULTRA JAPAN 2014。EMUFUCKAは9月27日（土）、東京・お台場の特設会場でUMF RADIOステージに出演しました。',
  event: {
    '@type': 'MusicEvent', name: 'EMUFUCKA at ULTRA JAPAN 2014 — UMF RADIO',
    startDate: '2014-09-27T13:00:00+09:00', endDate: '2014-09-27T13:40:00+09:00',
    performer: artist, location: venue('UMF RADIO, Tokyo Odaiba Ultra Park', 'Tokyo', 'JP'),
    superEvent: festival('ULTRA JAPAN 2014', '2014-09-27', '2014-09-28')
  },
  body: `
    <h2>Opening day in Odaiba</h2>
    <p>ULTRA’s <a href="${sources.ultra}">first Japanese edition</a> ran for two days, 27 and 28 September. The festival announced EMUFUCKA in a <a href="${sources.lineup}">September lineup update</a>. His Saturday slot was on UMF RADIO, one of three stages alongside the Main Stage and Ultra Worldwide Arena.</p>
    <h2>UMF RADIO on Saturday</h2>
    <p>EMUFUCKA’s 40-minute slot followed BUGLOUD and led into KENSHU. The afternoon continued with DJ Souljah, SONPUB and TeddyLoid. Times below are from <a href="${sources.radio}">Clubberia’s stage timetable</a>, in Tokyo time.</p>
    <dl><dt>12:20–13:00</dt><dd>BUGLOUD</dd><dt>13:00–13:40</dt><dd><strong>EMUFUCKA</strong></dd><dt>13:40–14:20</dt><dd>KENSHU</dd></dl>
    <h2>Tokyo and Barcelona in 2014</h2>
    <p>For two other performances that year, watch the <a href="/video/">RBMA DJ set at YouTube Space Tokyo</a> or listen to the <a href="/live/sonar-2014/">June live set at Sónar in Barcelona</a>.</p>`,
  jaBody: `
    <h2>日本初開催の初日</h2>
    <p><a href="${sources.ultra}">第1回ULTRA JAPAN</a>は、9月27日と28日の2日間、TOKYO ODAIBA ULTRA PARKで開催されました。EMUFUCKAの出演は<a href="${sources.lineup}">9月の追加ラインナップ</a>で発表。出演したUMF RADIOは、メインステージ、ULTRA WORLDWIDE ARENAと並ぶ3ステージのひとつです。</p>
    <h2>UMF RADIOのタイムテーブル</h2>
    <p>EMUFUCKAの持ち時間は13時からの40分間。BUGLOUDに続いて登場し、KENSHUへとつなぎました。この日の午後にはDJ SOULJAH、SONPUB、TeddyLoidも出演。以下は<a href="${sources.radio}">クラベリア掲載のタイムテーブル</a>から抜粋した日本時間の出演枠です。</p>
    <dl><dt>12:20–13:00</dt><dd>BUGLOUD</dd><dt>13:00–13:40</dt><dd><strong>EMUFUCKA</strong></dd><dt>13:40–14:20</dt><dd>KENSHU</dd></dl>
    <h2>同じ年の東京とバルセロナ</h2>
    <p>2014年の別公演の記録として、<a href="/ja/video/">YouTube Space TokyoでのRBMAのDJセット映像</a>と、<a href="/ja/live/sonar-2014/">6月にバルセロナで披露したSónarのライブ音源</a>も公開しています。</p>`
});

const rbma = feature({
  slug: 'rbma/new-york-2013',
  title: 'Red Bull Music Academy New York 2013',
  jaTitle: 'Red Bull Music Academy 2013 ニューヨーク校',
  description: 'EMUFUCKA joined Red Bull Music Academy in New York in 2013. Two studio tracks and a live recording from The Do-Over document his time in Manhattan.',
  jaDescription: '2013年、EMUFUCKAはレッドブル・ミュージック・アカデミー（RBMA）ニューヨーク校に参加。現地で制作した2曲と、マンハッタンの野外イベント「The Do-Over」のライブ音源を紹介します。',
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
    <p>The <a href="${sources.dates}">15th edition of the Academy</a> ran from 28 April to 31 May. EMUFUCKA, listed under Tokyo in the <a href="${sources.alumni}">alumni directory</a>, was one of <a href="${sources.academy}">62 participants</a>. In Chelsea, architect Jeffrey Inaba had converted four floors of the <a href="${sources.studios}">Monahan Express Company Building</a> into a home for nine recording studios, a lecture hall and RBMA Radio.</p>
    <figure>
      <img src="${studioPhoto}" width="1600" height="1066" alt="EMUFUCKA working at a studio console in Manhattan">
      <figcaption>Red Bull Music Academy, New York · Anthony Blasko / Red Bull Content Pool</figcaption>
    </figure>
    <h2>Two recordings from the sessions</h2>
    <p>The Academy’s compilation <a href="${sources.assets}"><cite>Various Assets – Not For Sale</cite></a> pairs a solo production with a collaboration. The track numbers below follow the Bandcamp edition.</p>
    <ol start="11">
      <li><a href="${sources.cavern}">Cavern</a> — EMUFUCKA · 4:27</li>
      <li value="16"><a href="${sources.tokyoria}">Tokyoria</a> — EMUFUCKA &amp; Trancemicsoul · 2:57</li>
    </ol>
    <h2>The Do-Over at Pier 17</h2>
    <p>On 26 May, EMUFUCKA took his live set down to Beekman Beer Garden Beach Club at South Street Seaport. Trancemicsoul also appeared on <a href="${sources.doOver}">the bill</a>. <a href="${audio.pier}">Listen to the performance on SoundCloud</a> or visit the <a href="/audio/">audio archive</a>.</p>
    <figure>
      <img src="${pierPhoto}" width="1600" height="1066" loading="lazy" alt="EMUFUCKA at the outdoor radio booth for The Do-Over in New York">
      <figcaption>The Do-Over, 26 May 2013 · Anthony Blasko / Red Bull Content Pool</figcaption>
    </figure>
    <p><a href="/photos/">See the New York photographs</a> · <a href="/discography/#various-assets">Explore the recording credits</a> · <a href="/live/sonar-2014/">The Academy stage at Sónar 2014</a></p>`,
  jaBody: `
    <h2>18丁目のビルに並ぶ9つのスタジオ</h2>
    <p><a href="${sources.dates}">第15回RBMA</a>の会期は4月28日から5月31日まで。<a href="${sources.alumni}">卒業生名簿</a>に東京からの参加者として載るEMUFUCKAは、<a href="${sources.academy}">この年に集まった62人</a>のひとりです。会場はチェルシー地区にある<a href="${sources.studios}">モナハン・エクスプレス・カンパニー・ビル</a>。建築家ジェフリー・イナバが4フロアを改装し、9つの録音スタジオ、講堂、RBMA Radioのスタジオを設けました。</p>
    <figure>
      <img src="${studioPhoto}" width="1600" height="1066" alt="マンハッタンのスタジオで機材に向かうEMUFUCKA">
      <figcaption>RBMAニューヨーク校　撮影 Anthony Blasko / Red Bull Content Pool</figcaption>
    </figure>
    <h2>ニューヨークで制作した2曲</h2>
    <p>RBMAのコンピレーション<a href="${sources.assets}">『Various Assets – Not For Sale』</a>には、ソロ作品「Cavern」とTrancemicsoulとの共作「Tokyoria」が収録されています。曲順はBandcamp版に準じています。</p>
    <ol start="11">
      <li><a href="${sources.cavern}">Cavern</a> — EMUFUCKA · 4分27秒</li>
      <li value="16"><a href="${sources.tokyoria}">Tokyoria</a> — EMUFUCKA &amp; Trancemicsoul · 2分57秒</li>
    </ol>
    <h2>ピア17でのThe Do-Over</h2>
    <p>5月26日、EMUFUCKAはサウス・ストリート・シーポートのBeekman Beer Garden Beach Clubでライブを披露。<a href="${sources.doOver}">この日の出演者</a>にはTrancemicsoulも名を連ねています。当日の音源は<a href="${audio.pier}">SoundCloud</a>と<a href="/ja/audio/">音源アーカイブ</a>で聴けます。</p>
    <figure>
      <img src="${pierPhoto}" width="1600" height="1066" loading="lazy" alt="ニューヨークの屋外ステージでThe Do-Overに出演したEMUFUCKA">
      <figcaption>2013年5月26日、The Do-Over　撮影 Anthony Blasko / Red Bull Content Pool</figcaption>
    </figure>
    <p><a href="/ja/photos/">ニューヨークの写真</a> · <a href="/ja/discography/#various-assets">楽曲の制作クレジット</a> · <a href="/ja/live/sonar-2014/">翌年のSónar出演記録</a></p>`
});

export const eventPages = [sonar, sxsw, ultra, rbma];
