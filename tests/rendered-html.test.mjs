import assert from "node:assert/strict";
import test from "node:test";
import worker from '../dist/server/index.js'
for (const path of ['/','/en'])test('server rendered home '+path,async()=>{
 const r=await worker.fetch(new Request('https://danielaalzate.com'+path),{},{waitUntil(){}})
 assert.equal(r.status,200)
 const html=await r.text()
 assert.ok(html.includes('lang="'+(path==='/'?'es':'en')+'"'))
 assert.equal(html.includes("Tarifas 2027"),path==='/')
 assert.equal(html.includes("Master of Music"),false)
 for (const asset of ["german-mejia-gm.webp","daniela-profile.webp","teatro-hero.webp","teatro-movil.mp4","teatro-portada.mp4"]) assert.ok(html.includes(asset))
 assert.ok(!html.includes("/teatro-hero.mp4"))
 assert.ok(html.includes('id="faq"'))
 assert.equal(html.match(/<details/g).length,6)
})
test("the studio has one location and serves two countries in both languages",async()=>{
 for(const path of ["/","/en","/es/servicios/diseno-web-artistas","/en/services/web-design-for-artists"]){
  const res = await worker.fetch(new Request("https://danielaalzate.com"+path),{},{waitUntil(){}})
  const html = await res.text()
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1])["@graph"]
  const studio = graph.find(v=>v["@type"]==="Organization") ?? graph.find(v=>v["@type"]==="Service")?.provider
  assert.equal(studio["@id"],"https://danielaalzate.com/#studio")
  assert.equal(studio.location.name,"Gandía")
  assert.equal(studio.location.containedInPlace.name,"La Safor")
  assert.equal(studio.location.containedInPlace.containedInPlace.name,"Valencia")
  assert.deepEqual(studio.areaServed.map(c=>c.identifier),["ES","CO"])
  assert.equal(studio.contactPoint.url,"https://wa.me/34624463748")
 }
})
