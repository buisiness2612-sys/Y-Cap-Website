import assert from 'node:assert/strict'
import { routes } from '../src/content.mjs'

const host = 'http://127.0.0.1:8790'
for (const [path, title] of routes) {
  const page = await fetch(host + path)
  assert.equal(page.status, 200, path)
  const html = await page.text()
  assert.ok(html.includes(title), path)
  assert.ok(html.includes('lang="nl"'), path)
  if (path !== '/') {
    const short = await fetch(host + path.slice(0, -1))
    assert.equal(short.status, 200, path)
    assert.equal(short.url, host + path)
    await short.body?.cancel()
  }
  if (path === '/') {
    for (const [, asset] of html.matchAll(/(?:href|src)="(\/(?:assets\/[^"]+|favicon\.svg))"/g)) {
      const file = await fetch(host + asset)
      assert.equal(file.status, 200, asset)
      assert.ok(!file.headers.get('content-type').includes('text/html'), asset)
      await file.body?.cancel()
    }
  }
}

const xml = await fetch(host + '/sitemap.xml')
assert.equal(xml.status, 200)
assert.match(xml.headers.get('content-type'), /application\/xml/)
const sitemap = await xml.text()
assert.ok(sitemap.includes(host + '/diensten/boekhouding/'))
assert.equal((sitemap.match(/<loc>/g) ?? []).length, 18)
const robots = await fetch(host + '/robots.txt')
assert.ok((await robots.text()).includes(host + '/sitemap.xml'))
assert.equal((await fetch(host + '/onbekende-pagina/')).status, 404)
assert.equal((await fetch(host + '/api/onbekend')).status, 404)
const config = await fetch(host + '/api/contact/config')
assert.deepEqual(await config.json(), {enabled:false})
const post = await fetch(host + '/api/contact', {method:'POST'})
assert.equal(post.status, 503)
assert.deepEqual(await post.json(), {received:false})
console.log('Workercontrole geslaagd voor alle ' + routes.length + ' routes, assets, sitemap, robots, 404 en standaard geblokkeerde verzending.')
