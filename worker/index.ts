import { handleContact } from './contact.mjs'
import { sitemap, robots } from '../src/seo.mjs'

type Env = {
  ASSETS: { fetch(request:Request):Promise<Response> }
  CONTACT_ENABLED?:string
  CONTACT_ORIGIN?:string
  CONTACT_WEBHOOK?:string
  CONTACT_TOKEN?:string
  TURNSTILE_SITE_KEY?:string
  TURNSTILE_SECRET_KEY?:string
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname,origin }=new URL(request.url)
    if(pathname==='/api'||pathname.startsWith('/api/')) return handleContact(request,env)
    if(pathname==='/sitemap.xml'||pathname==='/robots.txt') {
      const xml=pathname==='/sitemap.xml'
      const text=xml?sitemap(origin):robots(origin)
      return new Response(request.method==='HEAD'?null:text,{
        headers:{'Content-Type':(xml?'application/xml':'text/plain')+'; charset=utf-8','Cache-Control':'public, max-age=600'}
      })
    }
    return env.ASSETS.fetch(request)
  }
}
