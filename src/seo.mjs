import { routes } from './content.mjs'

function escapeText(value){
  return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
}
function indexable(path){return !['/privacy/','/voorwaarden/','/404/'].includes(path)}
function sitemap(origin){
  const entries=routes.filter(([path])=>indexable(path)).map(([path])=>`  <url><loc>${escapeText(origin+path)}</loc></url>`)
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+entries.join('\n')+'\n</urlset>\n'
}
function robots(origin){
  return 'User-agent: *\nAllow: /\nDisallow: /api/\n'+(origin?'Sitemap: '+origin+'/sitemap.xml\n':'')
}
function metadata([path,name,desc],origin=''){
  const title=escapeText(path==='/'?'YCAP Finance | '+name:name+' | YCAP Finance')
  const description=escapeText(desc)
  const url=escapeText(origin+path)
  const schema={'@context':'https://schema.org','@type':'AccountingService',name:'YCAP Finance',description:'Financiële administratie, boekhouding en belastingzaken voor ondernemers.',...(origin?{url:origin+'/'}:{})}
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#021a12">
<meta property="og:locale" content="nl_NL">
<meta property="og:site_name" content="YCAP Finance">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="${path.startsWith('/kennisbank/')&&path!=='/kennisbank/'?'article':'website'}">
${origin?`<link rel="canonical" href="${url}"><meta property="og:url" content="${url}">`:''}
${indexable(path)?'':'<meta name="robots" content="noindex">'}
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`
}

export { metadata, sitemap, robots }
