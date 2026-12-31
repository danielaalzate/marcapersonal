import {default as worker} from '../dist/server/index.js'
import {writeFileSync,mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const base='https://danielaalzate.com'
const get=path=>worker.fetch(new Request(new URL(path,base),{headers:{accept:'text/html'}}),{},{waitUntil(){}})
const locs=async u=>[...(await (await get(u)).text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(r=>new URL(r[1]).pathname)
const maps=await locs('/sitemap.xml')
const paths=(await Promise.all(maps.map(locs))).flat()
assert.equal(paths.length,new Set(paths).size)
assert.ok(paths.length>=8000)
const graph=new Map(),titles=new Set(),dupes=[],notes=[],alts=new Map(),descs=new Set(),missing=[]
for(const path of paths){
 const r=await get(path)
 assert.equal(r.status,200,path)
 const html=await r.text()
 assert.equal((html.match(/class="studio-logo"/g)||[]).length,2,path)
 for(const src of ['/segno-a.svg','/studio.css','/favicon.svg?v=segno-a','/favicon-segno-48.png','/apple-touch-icon.png']){
  assert.ok(html.includes(src),path+' missing '+src)
 }
 const en=path.startsWith('/en')
 const title=html.match(/<title>(.*?)<\/title>/)[1]
 if(titles.has(title))dupes.push([path,title]);titles.add(title)
 const desc=html.match(/<meta name="description" content="(.*?)"/)?.[1];assert.ok(desc,path)
 descs.add(desc)
 assert.ok(html.includes('<html lang="'+(en?'en':'es')+'"'),path)
 assert.equal((html.match(/<h1\b/g)||[]).length,1,path)
 const canonical=html.match(/<link rel="canonical" href="(.+?)"/g)
 assert.equal(canonical?.length,1,path)
 assert.equal(new URL(canonical[0].split('"')[3]).href,base+path)
 const alternate=[...html.matchAll(/<link rel="alternate" hreflang="(.*?)" href="(.*?)"/gi)]
 assert.equal(alternate.length,3,path)
 alts.set(path,new URL(alternate.find(a=>a[1]===(en?'es':'en'))[2]).pathname)
 const links=[...html.matchAll(/<a\b[^>]*?href="([^"]+)"/g)].map(a=>a[1])
 assert.ok(links.some(l=>l.startsWith("https://wa.me/34624463748?text=")),path)
 assert.ok(!html.includes('undefined')&&!html.includes('NaN')||path==='/'||path==='/en',path)
 const json=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
 assert.ok(json.length>0,path)
 for(const j of json)JSON.parse(j[1])
 const body=html.split('</head>')[1].split('<script')[0]
 if(en)assert.ok(!body.includes('Tarifas 2027')&&!body.includes('COP '),path)
 graph.set(path,links.filter(l=>l.startsWith('/')).map(l=>l.split('#')[0]))
 notes.push([path,base+path,en?'en':'es',title,desc,base+alts.get(path)])
}
for(const [path,links] of graph){
 assert.equal(alts.get(alts.get(path)),path,path)
 for(const l of links)if(!graph.has(l))missing.push([path,l])
}
const seen=new Set(['/'])
for(const path of seen)for(const l of graph.get(path)||[])seen.add(l)
console.log({maps,urls:paths.length,linked:seen.size,titles:titles.size,descs:descs.size,dupes:dupes.slice(0,5),missing:missing.slice(0,5)})
assert.deepEqual(missing,[])
assert.equal(seen.size,paths.length)
assert.equal(dupes.length,0)
assert.equal((await get('/es/atlas/interpretes/desconocido')).status,404)
assert.equal((await get('/en/')).headers.get('location'),base+'/en')
assert.equal((await get('https://www.danielaalzate.com/es/recursos?ref=qr')).headers.get('location'),base+'/es/recursos?ref=qr')
mkdirSync("outputs",{recursive:true})
const cell=s=>'"'+s.replaceAll('"','""').replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','""')+'"'
writeFileSync('outputs/urls.csv','\ufeffRuta,URL,Idioma,Título,Descripción,Traducción\r\n'+notes.map(c=>c.map(cell).join(',')).join('\r\n'))
