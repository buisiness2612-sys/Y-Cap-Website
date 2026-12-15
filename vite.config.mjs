import { defineConfig, loadEnv } from 'vite'
import { resolve } from 'node:path'
import { pageHtml, outputPages } from './src/render.mjs'
import { routes } from './src/content.mjs'

export default defineConfig(({mode})=>{
  const configured=loadEnv(mode, process.cwd(), 'SITE_URL').SITE_URL
  if(configured && !/^https:\/\/[a-z\d.-]+\/?$/i.test(configured))throw new Error('Gebruik voor SITE_URL een HTTPS-oorsprong zonder pad.')
  const origin=configured?new URL(configured).origin:''
  return {
    appType:'mpa',
    build:{
      outDir:'dist',assetsDir:'assets',
      target:'es2022', cssCodeSplit:false, sourcemap:false,
      rollupOptions:{input:resolve('src/main.mjs')}
    },
    plugins:[{
      name:'ycap-pages',
      configureServer(server){
        server.middlewares.use(async(req,res,next)=>{
          try {
            const path=new URL(req.url,'http://localhost').pathname
            const route=routes.find(([key])=>key===path || (key!=='/' && key.slice(0,-1)===path))
            if(path==='/api/contact/config'){
              res.setHeader('Content-Type','application/json')
              return res.end('{"enabled":false}')
            }
            if(!route)return next()
            const html=pageHtml(route,'','<script type="module" src="/src/main.mjs"></script>',origin)
            res.setHeader('Content-Type','text/html; charset=utf-8')
            res.end(await server.transformIndexHtml(path,html))
          } catch(error){next(error)}
        })
      },
      configurePreviewServer(server){
        server.middlewares.use('/api/contact/config',(_req,res)=>{
          res.setHeader('Content-Type','application/json')
          res.end('{"enabled":false}')
        })
      },
      enforce:'post',
      generateBundle(_,bundle){
        const css=Object.values(bundle).filter(f=>f.type==='asset'&&f.fileName.endsWith('.css'))
        const js=Object.values(bundle).find(f=>f.type==='chunk'&&f.isEntry)
        if(!js||!css.length)throw new Error('Ontbrekende Vite-uitvoer')
        const styles=css.map(s=>'<link rel="stylesheet" href="/'+s.fileName+'">').join('\n')
        const scripts='<script type="module" src="/'+js.fileName+'"></script>'
        for(const [fileName,source] of Object.entries(outputPages(styles,scripts,origin))){
          this.emitFile({type:'asset',fileName,source})
        }
      }
    }]
  }
})
