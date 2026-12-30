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
 assert.ok(html.includes("german-mejia-gm.png"))
 assert.ok(html.includes('id="faq"'))
 assert.equal(html.match(/<details/g).length,6)
})
