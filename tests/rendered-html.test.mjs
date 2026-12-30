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
