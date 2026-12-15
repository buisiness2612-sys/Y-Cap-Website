import { test, expect } from '@playwright/test'
import { routes } from '../src/content.mjs'
for(const width of [320,375,390,430,768,1024,1440,1920,2560]){
  test('Alle pagina’s op '+width+' px',async({page})=>{
    const issues=[]
    page.on('pageerror',err=>issues.push(err.message))
    page.on('response',resp=>{
      if(resp.status()>=400&&!resp.url().endsWith('/api/contact/config'))issues.push(resp.url())
    })
    await page.setViewportSize({width,height:width<600?844:1024})
    for(const [route] of routes){
      const response=await page.goto(route)
      expect(response.status()).toBe(200)
      await page.evaluate(()=>document.fonts.ready)
      await expect(page.locator('h1')).toBeVisible()
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),route).toBe(true)
      expect(await page.evaluate(()=>[...document.images].every(img=>img.complete&&img.naturalWidth>0)),route).toBe(true)
      if(route==='/'){
        const overlap=await page.evaluate(()=>{
          const rect=selector=>document.querySelector(selector).getBoundingClientRect()
          return rect('.good').bottom>rect('.period').top||rect('.flow').top<rect('.invoice span').bottom
        })
        expect(overlap).toBe(false)
        expect(await page.locator('.metric strong').evaluateAll(nodes=>nodes.some(n=>n.scrollWidth>n.clientWidth+1))).toBe(false)
        if(width<=1150){
          await page.getByRole('button',{name:'Menu openen'}).click()
          await expect(page.locator('.yc-nav')).toBeVisible()
          await page.keyboard.press('Escape')
          await expect(page.locator('.yc-nav')).toBeHidden()
        }
      }
    }
    expect(issues).toEqual([])
  })
}
test('Navigatie, dashboard, diensten en formulier',async({page})=>{
  await page.goto('/')
  const face=page.locator('#demo-face')
  const before=await face.locator('.metric strong').first().textContent()
  await page.getByLabel('Voorbeeldjaar').selectOption('2025')
  expect(await face.locator('.metric strong').first().textContent()).not.toBe(before)
  await page.getByRole('button',{name:'Dubbele staafgrafiek'}).click()
  await expect(face.locator('.profit-bar').first()).toBeVisible()
  await face.locator('.month').nth(3).click()
  await expect(face.locator('.plot-tip').nth(3)).toBeVisible()
  await page.getByRole('button',{name:/Inventarisatie/}).click()
  await expect(page.locator('#step-1')).toBeVisible()
  await page.getByRole('link',{name:'Ontdek onze diensten'}).click()
  await page.getByRole('link',{name:'Meer informatie over Boekhouding',exact:true}).click()
  await page.getByRole('link',{name:'Bespreek deze dienst'}).click()
  await expect(page.locator('#input-service')).toHaveValue('boekhouding')
  await page.getByRole('button',{name:/Vraag een/}).click()
  await expect(page.locator('#input-name-error')).toContainText('naam')
  await page.locator('#input-name').fill('Test')
  await page.locator('#input-email').fill('test@example.invalid')
  await page.getByRole('button',{name:/Vraag een/}).click()
  await expect(page.getByRole('alert')).toContainText('geen gegevens verzonden')
  await page.goto('/kennisbank/')
  await page.locator('#search').fill('winst')
  await expect(page.locator('.article-card:visible')).toHaveCount(1)
})
test('Beweging en reductie',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.goto('/')
  await expect.poll(()=>page.locator('.revenue-bar').first().evaluate(el=>getComputedStyle(el).animationName)).toBe('bars-grow')
  await page.emulateMedia({reducedMotion:'reduce'})
  await expect.poll(()=>page.locator('.line-chart path').first().evaluate(el=>getComputedStyle(el).animationName)).toBe('none')
})
