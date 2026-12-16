// Rebuild the static site from the nine English index pages + source modules.
// No runtime JavaScript is needed to read the catalogue, navigation or biographies.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { musicPages } from './music-pages.mjs';
import { eventPages } from './event-pages.mjs';
import { jaMeta, japaneseMain } from './ja-core.mjs';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
execFileSync(process.execPath, ['scripts/render-catalogs.mjs'], {stdio:'inherit'});
const site = 'https://www.emufucka.com';
const icon = '/image/avatars-000119125128-2ywodh-t500x500.jpg';
const cover = '/image/live-documents/sonar-2014-on-air.jpg';
const press = JSON.parse(readFileSync('data/press.json','utf8'));
const read = file => readFileSync(file, 'utf8');
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const decode = value => value.replace(/&(amp|ldquo|rdquo|oacute|quot|#39|iuml|ocirc);/g, (_,k)=>({amp:'&',ldquo:'“',rdquo:'”',oacute:'ó',quot:'"','#39':"'",iuml:'ï',ocirc:'ô'})[k]);
const abs = path => new URL(path,site).href;
const local = (path,ja) => (ja?'/ja':'')+path;
const linked = (html,ja) => ja ? html.replace(/href="\/(?!\/|ja\/|image\/|data\/)/g,'href="/ja/') : html;
const pathFor = path => path.slice(1)+'index.html';
const headInfo = {
  '/':['Home','ホーム','EMUFUCKA — Tokyo Beatmaker & Producer','Music by Tokyo beatmaker EMUFUCKA. Hear his album Rebirth, his remix of Yuzu’s “Wonderful World” and live sets from Sónar and SXSW.'],
  '/profile/':['Profile','プロフィール','EMUFUCKA Biography | Tokyo Beatmaker & RBMA Alumnus','How Tokyo beatmaker EMUFUCKA found his way from rap to electronic music, recorded “Cavern” in New York and took his live set to Sónar and SXSW.'],
  '/photos/':['Photos','写真','EMUFUCKA Photos | Sónar Barcelona & Red Bull Music Academy','Eight photos of EMUFUCKA at Sónar in Barcelona, YouTube Space Tokyo, The Do-Over and the Red Bull Music Academy studios in New York.'],
  '/highlights/':['Highlights','活動歴','EMUFUCKA Highlights | Sónar, SXSW, ULTRA JAPAN & RBMA','EMUFUCKA at Red Bull Music Academy, Sónar, ULTRA JAPAN and SXSW, plus the Soulection Japan Tour and the video for “Castle.”'],
  '/press/':['Press','メディア','EMUFUCKA Press | Interviews, Reviews & Radio','Interviews with EMUFUCKA, reviews of his music and coverage of his live sets in The Japan Times, WIRED Japan and XLR8R, plus radio playlists.'],
  '/video/':['Video','映像','EMUFUCKA Videos | Live Sets & “Castle” Music Video','Watch EMUFUCKA’s video for “Castle,” his DJ set at YouTube Space Tokyo and live sets from 2.5D and the Soulection Japan Tour.'],
  '/audio/':['Audio','音源','EMUFUCKA Live Recordings | SXSW, Sónar & The Do-Over','Hear EMUFUCKA live at SXSW in Austin, Sónar in Barcelona and The Do-Over in New York. His 2012 DJ mix for Fremdtunes rounds out the selection.'],
  '/discography/':['Discography','作品一覧','EMUFUCKA Discography | Albums, EPs, Remixes & Credits','Track lists and credits for EMUFUCKA’s albums, EPs and singles, including Rebirth, Xosmos and Retrace, plus his remix of Yuzu’s “Wonderful World.”'],
  '/live/':['Live','公演記録','EMUFUCKA Live Archive | Tour Dates & Festivals 2012–2019','EMUFUCKA’s live dates from 2012 to 2019, including Tokyo club nights, The Do-Over in New York, Sónar in Barcelona and SXSW in Austin.']
};
const core = Object.keys(headInfo);
const releases = musicPages.map(p=>({...p,path:'/discography/'+p.slug+'/',parent:'/discography/'}));
const events = eventPages.map(p=>({...p,path:'/'+p.slug+'/',parent:p.slug.startsWith('rbma/')?'/highlights/':'/live/'}));
const details = new Map([...releases,...events].map(p=>[p.path,p]));
const paths = [...core,...details.keys()];
const template = read('index.html');
const footer = template.match(/<footer class="site-footer">[\s\S]*?<\/footer>/)[0];
const artistId = site+'/#artist';
const artist = {
  '@type':'Person','@id':artistId,name:'EMUFUCKA',url:site+'/',image:site+icon,
  jobTitle:'Electronic music artist and producer',workLocation:{'@type':'City',name:'Tokyo'},
  sameAs:['https://soundcloud.com/emufucka','https://open.spotify.com/artist/1bqkaruezjnwOHxd4HUyx1',
    'https://music.apple.com/us/artist/emufucka/424908075','https://www.youtube.com/user/EMUFUCKA',
    'https://www.facebook.com/emuf.cka','https://x.com/emufucka','https://www.discogs.com/artist/2192327-Emufucka',
    'https://www.tunecore.co.jp/artists/emufucka','https://ra.co/dj/emufucka']
};
const videoDates = new Map([
  ['c5COWmq5dIo','2014-11-20'],['l8CsHaZwKo0','2014-04-06'],['gI1u3xiaavA','2013-01-17'],['hyUw-okvCSg','2020-12-03']
]);
function media(path,html) {
  if(path==='/photos/') return [...html.matchAll(/<figure[^>]*>\s*<img src="([^"]+)"[^>]*alt="([^"]+)"[\s\S]*?<small class="photo-credit">([^<]+)<\/small>/g)].map(([,image,alt,credit])=>({
    '@type':'ImageObject',contentUrl:abs(image),name:decode(alt),about:{'@id':artistId},
    ...(!/pending|確認中|未確認/i.test(credit)?{creditText:decode(credit.split(' / ').slice(1).join(' / '))}:{})
  }));
  if(path==='/press/')return press.filter(row=>row[4]).map(([,source,,label,url])=>({'@type':'WebPage',url,name:source+' — '+label}));
  if(path==='/audio/'||path==='/video/')return [...html.matchAll(/<article class="(?:video|sound)-card">([\s\S]*?)<\/article>/g)].map(([,block])=>{
    const name=decode(block.match(/<h3>(.*?)<\/h3>/)[1]);
    const embedUrl=decode(block.match(/<iframe[^>]*src="([^"]+)"/)[1]);
    if(path==='/audio/')return {'@type':'AudioObject',name,embedUrl,creator:{'@id':artistId},
      url:[...block.matchAll(/href="(https:\/\/soundcloud.com\/emufucka\/[^"]+)"/g)][0][1]};
    const id = new URL(embedUrl).pathname.split('/').pop();
    if(!videoDates.has(id)) throw Error('Check video upload date for '+id);
    return {'@type':'VideoObject',name,about:{'@id':artistId},uploadDate:videoDates.get(id),
      thumbnailUrl:'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg',embedUrl:embedUrl.split('?')[0],
      url:'https://www.youtube.com/watch?v='+id};
  });
  return [];
}
function graph(path,ja,meta,main,detail) {
  const url=abs(local(path,ja)), home=path==='/',profile=path==='/profile/';
  const lang=ja?'ja':'en';
  const website={'@type':'WebSite','@id':site+'/#website',name:'EMUFUCKA',url:site+'/',inLanguage:['en','ja'],publisher:{'@id':artistId}};
  const page={'@type':profile?'ProfilePage':home||detail?'WebPage':'CollectionPage','@id':url+'#webpage',
    name:meta.title,url,description:meta.description,inLanguage:lang,isPartOf:{'@id':website['@id']}};
  const graph=[website,page];
  if(profile||home) page.mainEntity=artist;
  else {
    graph.push(artist);
    page.about={'@id':artistId};
    if(detail) page.mainEntity=ja?detail.jaStructured:detail.structured;
    else {
      const collection=path==='/discography/'?releases:path==='/live/'||path==='/highlights/'?events:[];
      const items=collection.length?collection.filter(p=>main.includes('href="'+local(p.path,ja)+'"')).map(p=>({
        '@type':'WebPage',name:ja?p.jaTitle:p.title,url:abs(local(p.path,ja))
      })):media(path,main);
      if(items.length) page.mainEntity={'@type':'ItemList',numberOfItems:items.length,itemListElement:items.map((item,i)=>({'@type':'ListItem',position:i+1,item}))};
    }
  }
  if(detail) page.breadcrumb={'@type':'BreadcrumbList',itemListElement:['/',detail.parent,path].map((p,i)=>({
    '@type':'ListItem',position:i+1,item:abs(local(p,ja)),name:i===0?'EMUFUCKA':i===1?headInfo[p][Number(ja)]:(ja?detail.jaTitle:detail.title)
  }))};
  return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c');
}

const recommendations={
  '/':['discography/rebirth','discography/yuzu-remix','live/sonar-2014','rbma/new-york-2013'],
  '/photos/':['live/sonar-2014','rbma/new-york-2013','video'],
  '/profile/':['discography','audio','press'],
  '/highlights/':['video','photos','live'],
  '/press/':['rbma/new-york-2013','live/sonar-2014','video'],
  '/audio/':['live/sxsw-2016','live/sonar-2014','rbma/new-york-2013'],
  '/video/':['audio','highlights','photos'],
  '/discography/':['audio','video','live'],
  '/live/':['photos','audio','video']
};
function related(path,ja,detail) {
  const targets=recommendations[path]??(detail.parent==='/discography/'?['discography','audio','profile']:['live','audio','photos']);
  const links=targets.map((value,index)=>{
    const target='/'+value+'/',p=details.get(target);
    let label=p?(ja?p.jaTitle:p.title):headInfo[target][+ja];
    if(value==='discography/yuzu-remix')label=ja?'ゆず「ワンダフルワールド」のリミックス':'Yuzu — “Wonderful World” (Remix)';
    return '      <a href="'+local(target,ja)+'"><span>0'+(index+1)+'</span> '+esc(label)+'</a>';
  });
  return '<nav class="related" aria-labelledby="related-heading">\n      <h2 id="related-heading">'+(ja?'関連ページ':'Explore more')+'</h2>\n'+links.join('\n')+'\n    </nav>';
}

function article(detail,ja){
  const heading=ja?detail.jaTitle:detail.title;
  const art=detail.image?'\n        <img class="story-art" src="'+esc(detail.image)+'" alt="'+esc(heading)+(ja?'のジャケット':' cover')+'">':'';
  return `<main>
    <article class="story">
      <header class="story-heading">
        <nav class="crumbs" aria-label="${ja?'パンくず':'Breadcrumb'}"><a href="${local('/',ja)}">EMUFUCKA</a> / <a href="${local(detail.parent,ja)}">${headInfo[detail.parent][+ja]}</a></nav>
        <h1>${esc(heading)}</h1>
        <p class="story-lede">${esc(ja?detail.jaDescription:detail.description)}</p>${art}
      </header>
      <div class="story-body">
        ${(ja?detail.jaBody:detail.body).trim()}
      </div>
    </article>
  </main>`;
}

function render(path,ja,original){
  const detail=details.get(path),lang=ja?'ja':'en',other=ja?'en':'ja';
  const meta=detail?{title:(ja?detail.jaTitle:detail.title)+(ja?'｜EMUFUCKA':' | EMUFUCKA'),description:ja?detail.jaDescription:detail.description}
    :ja?jaMeta[path]:{title:headInfo[path][2],description:headInfo[path][3]};
  let main=detail?article(detail,ja):original.match(/<main>[\s\S]*?<\/main>/)[0].replace(/    <nav class="related"[\s\S]*?<\/nav>\n/,'');
  if(ja&&!detail)main=linked(japaneseMain(path,main),ja);
  const marker=main.includes('    <nav class="room-pagination"')?'    <nav class="room-pagination"':'  </main>';
  main=main.replace(marker,'    '+related(path,ja,detail)+'\n'+marker);
  const inline=original?.match(/<style>[\s\S]*?<\/style>/)?.[0]||'';
  const image=detail?.image||detail?.structured.image||(['/', '/photos/','/live/','/press/','/highlights/'].includes(path)?cover:icon);
  const displayTitle=esc(meta.title),description=esc(meta.description);
  const canonical=abs(local(path,ja));
  const nav=core.slice(1).map(p=>'      <a href="'+local(p,ja)+'"'+(path===p?' aria-current="page"':'')+'>'+headInfo[p][+ja]+'</a>').join('\n');
  const foot=ja?footer.replace('Social links','公式アカウント').replaceAll(/aria-label="EMUFUCKA on ([^"]+)"/g,'aria-label="EMUFUCKAの$1"'):footer;
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${displayTitle}</title>
  <meta name="description" content="${description}">
  <meta name="robots" content="max-image-preview:large">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="en" href="${site+path}">
  <link rel="alternate" hreflang="ja" href="${site+'/ja'+path}">
  <link rel="alternate" hreflang="x-default" href="${site+path}">
  <meta property="og:type" content="${detail?'article':'website'}">
  <meta property="og:title" content="${displayTitle}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:site_name" content="EMUFUCKA">
  <meta property="og:locale" content="${ja?'ja_JP':'en_US'}">
  <meta property="og:locale:alternate" content="${ja?'en_US':'ja_JP'}">
  <meta property="og:image" content="${abs(image)}">
  <meta property="og:image:alt" content="${displayTitle}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${displayTitle}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${abs(image)}">
  <meta name="twitter:image:alt" content="${displayTitle}">
  <script type="application/ld+json">${graph(path,ja,meta,main,detail)}</script>
  <script src="/javascripts/ai-referral.js"></script>
  <script src="//assets.adobedtm.com/launch-EN55cd23628bbd44698a353b23d0bac718.min.js" async></script>
  <link rel="icon" href="${icon}">
  <link rel="apple-touch-icon" href="${icon}">
  <link rel="stylesheet" href="/stylesheets/styles.css?v=artist-polish-20260605">
  ${inline}
  <link rel="stylesheet" href="/stylesheets/archive.css?v=20261215">
</head>
<body class="${detail?'story-page':path==='/'?'home-page':'room-page'}">
  <header class="site-nav" aria-label="${ja?'サイト案内':'Site navigation'}">
    <a class="nav-mark" href="${local('/',ja)}" aria-label="${ja?'EMUFUCKA ホーム':'EMUFUCKA home'}">EMUFUCKA</a>
    <nav class="nav-links" aria-label="${ja?'メインメニュー':'Primary'}">
${nav}
      <a class="language" href="${local(path,!ja)}" lang="${other}" hreflang="${other}">${ja?'EN':'日本語'}</a>
    </nav>
  </header>
  ${main}
  ${foot}
</body>
</html>
`.replace(/ +$/gm,'');
}
const urls=[];
for(const path of paths){
  const original=details.has(path)?undefined:read(pathFor(path));
  for(const ja of [false,true]){
    const target=local(path,ja);
    if(target!=='/')mkdirSync(target.slice(1),{recursive:true});
    const output=render(path,ja,original);
    writeFileSync(pathFor(target),output);
    urls.push(abs(target));
  }
}
writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
  urls.map(url=>'  <url><loc>'+esc(url)+'</loc></url>').join('\n')+'\n</urlset>\n');
console.log('Built '+urls.length+' pages in English and Japanese.');
