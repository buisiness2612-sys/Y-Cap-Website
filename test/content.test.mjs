import test from 'node:test'
import assert from 'node:assert/strict'
import { outputPages } from '../src/render.mjs'
import { routes, services } from '../src/content.mjs'
import { examples, overview, coords } from '../src/figures.mjs'
import { validate } from '../src/validation.mjs'
test('Alle routes bestaan. Titels en beschrijvingen zijn uniek.',()=>{
  const files=outputPages('','','https://example.invalid')
  const titles=new Set(),descriptions=new Set()
  for(const [path] of routes){
    const html=files[path.slice(1)+'index.html']
    assert.ok(html)
    assert.equal((html.match(/<h1[> ]/g)||[]).length,1)
    titles.add(html.match(/<title>(.+?)<\/title>/)[1])
    descriptions.add(html.match(/name="description" content="(.+?)"/)[1])
    for(const [,href] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)){
      const route=href.split('?')[0]
      assert.ok(files[route.slice(1)+'index.html'],href)
    }
  }
  assert.equal(titles.size,routes.length)
  assert.equal(descriptions.size,routes.length)
  assert.ok(files['sitemap.xml'].includes('https://example.invalid/contact/'))
  assert.ok(!files['sitemap.xml'].includes('privacy/'))
})
test('Democijfers zijn volledig en consistent',()=>{
  for(const year of Object.keys(examples)){
    const demo=overview(year)
    for(const series of [demo.revenue,demo.profit,demo.balance]){
      assert.equal(series.length,12)
      assert.ok(series.every(x=>Number.isFinite(x)&&x>0))
    }
    assert.ok(coords(demo.revenue).every(([x,y])=>x>0&&x<480&&y>0&&y<160))
    assert.ok(demo.profit.every((x,i)=>x<=demo.revenue[i]))
    if(examples[year-1])assert.equal(demo.balance.at(-1)-examples[year-1].balance.at(-1),demo.flow)
  }
})
test('Velden weigeren ongeldige invoer en laten alleen bekende waarden door',()=>{
  const valid={name:'Test',email:'test@example.invalid',service:services[0].slug}
  assert.equal(validate(valid).ok,true)
  for(const dirty of [{name:''},{name:'A\nB'},{email:'@'},{phone:'abc'},{business:'?'},{service:'fake'},{website:'bot'},{message:'x'.repeat(1801)},{company:42}]){
    assert.equal(validate({...valid,...dirty}).ok,false)
  }
  assert.equal(validate({...valid,other:'test'}).values.other,undefined)
})
