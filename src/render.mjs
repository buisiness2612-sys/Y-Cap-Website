import { renderToStaticMarkup } from 'react-dom/server'
import { h } from './h.mjs'
import { Page } from './pages.mjs'
import { routes } from './content.mjs'
import { metadata, robots, sitemap } from './seo.mjs'

function pageHtml(route,styles,scripts,origin=''){
  const markup=renderToStaticMarkup(h(Page,{path:route[0]}))
  return `<!doctype html>
<html lang="nl"><head>
${metadata(route,origin)}
${styles}
${scripts}
</head><body>${markup}</body></html>`
}
function outputPages(styles,scripts,origin=''){
  const files={}
  for(const route of routes){
    const key=route[0].slice(1)+'index.html'
    files[key]=pageHtml(route,styles,scripts,origin)
  }
  files['404.html']=`<!doctype html><html lang="nl"><head>${metadata(['/404/','Pagina niet gevonden','Keer terug naar het overzicht.'])}${styles}</head><body><main class="yc-site"><div class="wrap block"><h1>Pagina niet gevonden</h1><p><a class="text-link" href="/">Terug naar de homepage</a></p></div></main></body></html>`
  files['robots.txt']=robots(origin)
  // Without a production origin the Worker emits an absolute sitemap per request.
  if(origin)files['sitemap.xml']=sitemap(origin)
  return files
}

export { pageHtml, outputPages }
