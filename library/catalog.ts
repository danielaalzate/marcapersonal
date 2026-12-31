import {icons,homeLabel} from "./brand"
import {studio,markets} from "./studio"
import {index, data} from "./records.js"
import {groups, names, origin, atlas, hub, root, basePath, wa,label} from "./topics"
import {library, external, pathFor, type Piece} from "./editorial"
const iconLinks = Object.entries(icons).flatMap(([kind, files]) =>
 files.map(i => '<link rel="'+(kind==='apple'?'apple-touch-icon':'icon')+'" type="'+i.type+'" sizes="'+i.sizes+'" href="'+i.url+'">')
).join("")
type Row=[string,string,string,string,number]
type Item={key:string, title:string, url:string,alt:string, description:string, type:string, lang:boolean, i?:number, piece?:Piece,group?:string}
const rows=index as Row[]
const catalog=new Map<string,Item>()
const parts=new Map<string,number[]>()
const detail=(i:number,en:boolean)=>basePath(en,rows[i][0])+'/'+rows[i][1]
const category=(k:string,en:boolean)=>basePath(en,rows[parts.get(k)![0]][0])+'/'+(en?k:fold(label(k,false)))
function fold(s:string){return s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
function put(p:Item){if(catalog.has(p.url))throw Error(p.url); catalog.set(p.url,p)}
rows.forEach(([, , ,k],i)=>{if(!parts.has(k))parts.set(k,[]);parts.get(k)!.push(i)})
export const editions=[false,true].map(en=>{
 const a=Number(en),lang=en?'en':'es'
 const ps=library.map(pair=>pair[a])
 const lists=['a','m','r'].map(t=>[...parts.keys()].filter(k=>rows[parts.get(k)![0]][0]===t).sort((l,r)=>label(l,en).localeCompare(label(r,en),lang)))
 put({key:'hub',url:hub(en),alt:hub(!en),title:en?'Arts marketing resources':'Recursos de marketing cultural',description:en?'Guides, worksheets and practical comparisons for artists, galleries, historians, architects and performing arts venues.':'Guías, plantillas y comparativas para artistas, galerías, historiadores, estudios de arquitectura y salas de artes escénicas.',lang:en,type:'hub'})
 put({key:'atlas',url:atlas(en),alt:atlas(!en),title:en?'Cultural atlas for portfolios and programmes':'Atlas cultural de portafolios y programación',description:en?'Explore 4,000 documented examples from the MoMA collection and New York Philharmonic programmes. Create a portfolio or curate a concert.':'Explora 4.000 ejemplos documentados en el MoMA y la Filarmónica de Nueva York para preparar un portafolio o programar un concierto.',lang:en,type:'atlas'})
 ps.forEach((p,i)=>put({key:p.id,url:pathFor(p,en),alt:pathFor(library[i][1-a],!en),title:p.title,description:p.intro,lang:en,type:p.t,piece:p}))
 for(const [k,ii] of parts){
  const n=label(k,en)
  put({key:k,url:category(k,en),alt:category(k,!en),title:n+(en?' · Cultural atlas':' · Atlas cultural'),lang:en,type:'group',group:k,description:n+' · '+ii.length+(en?' examples. ':' ejemplos. ')+groups[k][a+2]})
 }
 rows.forEach(([t,s,n,k,c],i)=>{
  const title=n+(t==='a'?(en?' · Portfolio study':' · Estudio de portafolio'):t==='m'?(en?' · Repertoire':' · Repertorio'):(en?' · Programme pairings':' · Programación'))
  const description=t==='a'?(en?'Explore a selection from '+c+' distinct titles by '+n+' in MoMA’s data and learn to order a visual portfolio.':'Explora una selección entre '+c+' títulos distintos de '+n+' en los datos del MoMA y aprende a ordenar un portafolio visual.'):t==='m'?(en?'Repertoire study for '+n+' across '+c+' New York Philharmonic programmes. Plan the listening section of an EPK.':'Estudia el repertorio de '+n+' en '+c+' programas de la Filarmónica de Nueva York para organizar las escuchas de tu EPK.'):(en?'What has been programmed with '+n+'? Pairings across '+c+' New York Philharmonic programmes.':'¿Con qué se ha programado '+n+'? Combinaciones en '+c+' programas de la Filarmónica de Nueva York.')
  put({key:s,title,description,url:detail(i,en),alt:detail(i,!en),lang:en,type:t,i,group:k})
 })
 return {ps,lists}
})
export {catalog}
const esc=(x:unknown)=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const link=(url:string,title:string,cls='')=>'<a class="'+cls+'" href="'+esc(url)+'">'+esc(title)+'</a>'
const tag=(s:string)=>'<p class="label">'+esc(s)+'</p>'
function list(links:string[]){return '<ul class="links">'+links.map(v=>'<li>'+v+'</li>').join('')+'</ul>'}
const section=(s:string,body:string)=>'<section><h2>'+esc(s)+'</h2>'+body+'</section>'
const para=(s:string)=>'<p>'+esc(s)+'</p>'
const note=(s:string)=>'<p class="note">'+esc(s)+'</p>'
const json=(obj:unknown)=>'<script type="application/ld+json">'+JSON.stringify(obj).replaceAll('<','\\u003c')+'</script>'
const sourceUrl=(art:boolean,id:string)=>art?'https://www.moma.org/collection/works/'+id:'https://archives.nyphil.org/asset-management/'+id
const attribution=(en:boolean,art:boolean)=>'<aside class="credits">'+(art?
 link("https://github.com/MuseumofModernArt/collection","The Museum of Modern Art")+' · '+link('https://doi.org/10.5281/zenodo.25745363','MoMA Open Data'):
 link("https://github.com/nyphilarchive/PerformanceHistory","New York Philharmonic Performance History")+' · '+link('https://data.nyphil.org/performance-history/','Data Explorer'))+' · '+link('https://creativecommons.org/publicdomain/zero/1.0/','CC0')+note(en?'Metadata selected, grouped and analysed by Daniela Alzate Studio. Original titles retained. Research snapshot, 30 December 2026. No affiliation or endorsement.':'Daniela Alzate Studio seleccionó, agrupó y analizó los metadatos. Títulos de catálogo en idioma original. Corte del 30 de diciembre de 2026. Sin afiliación ni aval institucional.')+'</aside>'
function worksheet(fields:string[],en:boolean){
 return '<form class="sheet" autocomplete="off">'+fields.map((f,i)=>'<label>'+esc(f)+'<textarea rows="2" maxlength="1800" name="f'+i+'"></textarea></label>').join('')+note(en?'Write in any field. Save your text before leaving this page. Your answers stay on this device.':'Completa los campos que necesites. Descarga el texto antes de salir. Tus respuestas se quedan en este dispositivo.')+'<button type="button" data-download>'+(en?'Download editable text':'Descargar texto editable')+'</button> <button type="button" data-print>'+(en?'Print or save PDF':'Imprimir o guardar PDF')+'</button></form>'
}
export function render(p:Item){
 const en=p.lang,a=+en,{ps,lists}=editions[a],piece=p.piece,k=p.group
 const home=root(en),res=hub(en),at=atlas(en),isStudy=p.i!==undefined
 const L=(id:string)=>ps.find(q=>q.id===id)!
 const go=(q:Piece)=>link(pathFor(q,en),q.title)
 const indexName=en?'Resources':'Recursos'
 const discipline=p.type==='group'?rows[parts.get(k!)![0]][0]:p.type
 const service=piece?.service||(discipline==='r'?'growth':discipline==='m'?'epk':discipline==='a'?(k==='architecture'?'architecture':'portfolio'):'web')
 const offer=L(service)
 let body='',lead=p.description,related='',crumbs=[[home,en?'Home':'Inicio'],[res,indexName]]
 let eyebrow=en?'Daniela Alzate Studio':'Daniela Alzate Studio'
 if(p.type==='hub'){
   body='<div class="catalogue">'+['s','g','d','c','l','x'].map(t=>section(names[t][a],list(ps.filter(x=>x.t===t).map(go)))).join('')+'</div>'
   related=link(at,en?'Explore the cultural atlas':'Explorar el atlas cultural','feature')
   crumbs.pop()
 }else if(piece){
   eyebrow=names[p.type][a]
   body=piece.sections.map(([head,body],i)=>section(head,para(body)+(external[piece.id]?link(external[piece.id][i],en?'Visit the institution':'Consultar la fuente','source'):''))).join('')+(piece.fields?worksheet(piece.fields,en):'')
   if(piece.source)body+=note(en?'Further reading':'Para ampliar')+link(piece.source[1],piece.source[0],'source')
   const also=ps.filter(q=>q.service===service&&q.id!==piece.id&&q.t!=='s')
   related=list([...also.slice(0,4).map(go),link(at,en?'Explore the cultural atlas':'Explorar el atlas cultural'),link(res,en?'All resources':'Todos los recursos')])
 }else if(p.type==='atlas'){
   body='<div class="catalogue">'+lists.map((keys,pos)=>section(names[['a','m','r'][pos]][a],list(keys.map(key=>link(category(key,en),label(key,en)+' · '+parts.get(key)!.length))))).join('')+'</div>'
   body+=section(en?'How to use this atlas':'Cómo usar este atlas',para(en?'Pick a discipline and open a study. Compare source records, then use the worksheet to plan your own portfolio, press kit or season. Each exercise is an editorial suggestion, independent of the institutions and artists.':'Elige una disciplina y abre un estudio. Compara los registros originales y usa la plantilla para preparar tu portafolio, tu dossier o tu temporada. Los ejercicios son propuestas independientes de las instituciones y artistas.')+para(en?'The art selection favours credits with more distinct dated titles. The musical selection requires three distinct works and programmes per performer or five programmes with pairings per work. Categories are editorial groupings based on media, credits and title terms. This is a working sample, not a ranking.':'En arte se priorizan créditos con más títulos fechados distintos. En música se exigen tres obras y programas diferentes por intérprete o cinco programas con otras piezas por obra. Las categorías se orientan por técnicas, créditos y términos del título. Es una muestra de trabajo sin orden de mérito.')+attribution(en,true)+attribution(en,false))
   related=list(['music','find','five'].map(id=>go(L(id))))
 }else if(k){
   const ii=parts.get(k)!,t=rows[ii[0]][0]
   crumbs.push([at,en?'Cultural atlas':'Atlas cultural'])
   eyebrow=names[t][a]
   if(isStudy){
     crumbs.push([category(k,en),label(k,en)])
     const result=study(p);lead=result.lead;body=result.body
     const pos=ii.indexOf(p.i!)
     related=list([go(L(t==='a'?(k==='architecture'?'five':'work'):t==='m'?'music':'ten')),...[1,2].map(n=>{const dest=ii[(pos+n)%ii.length];return link(detail(dest,en),rows[dest][2])}),link(category(k,en),label(k,en))])
   }else{
     body='<div class="filter"><label>'+(en?'Find by name or title':'Buscar por nombre o título')+'<input type="search" autocomplete="off"></label><output aria-live="polite"></output></div><div class="directory">'+list(ii.map(i=>link(detail(i,en),rows[i][2])))+'</div>'
     related=list([link(at,en?'All disciplines':'Todas las disciplinas'),link(res,indexName)])
   }
 }
 const desc=p.description.length<=162?p.description:p.description.slice(0,156).replace(/ [^ ]*$/,'')+'…'
 const title=p.title+' | Daniela Alzate'
 const cta=piece?.cta||offer.cta
 const lang=en?'en':'es'
 const logo='<a class="studio-logo" href="'+home+'" aria-label="'+homeLabel(en)+'"><img src="/segno-a.svg" alt="" width="42" height="42"><span>Daniela Alzate <b>Studio</b></span></a>'
 const canonical=origin+p.url
 const markup={"@context":"https://schema.org","@graph":[{"@type":"BreadcrumbList",itemListElement:[...crumbs,[p.url,p.title]].map(([u,name],i)=>({"@type":"ListItem",position:i+1,name,item:origin+u}))},{"@type":p.type==='s'?'Service':piece?'Article':isStudy?'WebPage':'CollectionPage',name:p.title,url:canonical,description:desc,...(p.type==='s'?{provider:studio,areaServed:markets,serviceType:p.title}:{inLanguage:lang,author:{"@type":"Organization","@id":origin+"/#studio",name:"Daniela Alzate Studio",url:origin+"/"},...(piece?{headline:p.title,datePublished:"2026-12-30",image:origin+'/og.png'}:{})})}]}
 return '<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><meta name="description" content="'+esc(desc)+'"><link rel="canonical" href="'+canonical+'">'+['es','en','x-default'].map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+origin+((l==='en')===en?p.url:p.alt)+'">').join('')+'<meta property="og:url" content="'+canonical+'"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(desc)+'"><meta property="og:image" content="'+origin+'/og.png"><meta property="og:type" content="'+(piece&&p.type!=='s'?'article':'website')+'"><meta name="twitter:card" content="summary_large_image">'+iconLinks+'<link rel="stylesheet" href="/studio.css"><link rel="stylesheet" href="/reading.css">'+json(markup)+'<script defer src="/reading.js"></script><script defer src="/measure.js"></script><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"4a003a6401904b2fa13cde6cd1cac83d"}\'></script></head><body>'+
 '<header class="reading-header">'+logo+'<nav>'+link(res,indexName)+link(at,'Atlas')+link(p.alt,en?'ES':'EN')+'</nav></header><main><div class="crumb">'+crumbs.map(([u,t])=>link(u,t)).join(' / ')+'</div>'+
 '<article><div class="opening">'+tag(eyebrow)+'<h1>'+esc(p.title)+'</h1>'+para(lead)+'</div>'+((piece||isStudy)?'<div class="by">'+link(home+'#perfil','Daniela Alzate Studio')+' · '+(en?'30 December 2026':'30 de diciembre de 2026')+'</div>':'')+body+'</article>'+
 '<aside class="talk">'+tag(en?'Free first conversation':'Primera conversación gratuita')+'<h2>'+esc(cta)+'</h2>'+((p.key!==service)?link(pathFor(offer,en),offer.title):link(home+'#servicios',en?'All services':'Todos los servicios'))+'<a class="contact" href="'+esc(wa(en,p.title))+'" target="_blank" rel="noopener noreferrer">'+(en?'Message Daniela on WhatsApp':'Escribir a Daniela por WhatsApp')+'</a></aside>'+
 section(en?'Keep exploring':'Sigue explorando',related)+'</main><footer>'+logo+link(home,'© 2026 Daniela Alzate Afanador')+link(home+'#clientes',en?'Clients':'Clientes')+'</footer></body></html>'
}
const maps=['pages','portfolios','performers','programming']
const codes=['','a','m','r']
const xml=(txt:string)=>new Response('<?xml version="1.0" encoding="UTF-8"?>'+txt,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public,max-age=600'}})
export function route(request:Request,url:URL){
 const path=url.pathname
 if(!['GET','HEAD'].includes(request.method))return
 if(url.hostname==='www.danielaalzate.com')return Response.redirect(origin+path+url.search,301)
 if(path==='/es'||path==='/es/')return Response.redirect(url.origin+'/'+url.search,301)
 if(path.length>1&&path.endsWith('/')&&/^\/(en|es)(\/|$)/.test(path))return Response.redirect(url.origin+path.replace(/\/+$/,'')+url.search,301)
 if(path==='/sitemap.xml')return xml('<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+maps.map(m=>'<sitemap><loc>'+origin+'/sitemap-'+m+'.xml</loc></sitemap>').join('')+'</sitemapindex>')
 const which=maps.findIndex(m=>path==='/sitemap-'+m+'.xml')
 if(which>=0){
 const urls=(which===0?['/','/en']:[]).concat([...catalog.values()].filter(p=>which?p.type===codes[which]:!codes.includes(p.type)).map(p=>p.url))
 return xml('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<url><loc>'+origin+u+'</loc></url>').join('')+'</urlset>')
 }
 const page=catalog.get(path)
 if(page)return new Response(request.method==='HEAD'?null:render(page),{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=120, s-maxage=1800','X-Content-Type-Options':'nosniff'}})
}
function study(p:Item){
 const en=p.lang,a=+en,i=p.i!,[t,,n,k,c]=rows[i]
 const [m,examples,counts]=JSON.parse(data[i])
 const art=t==='a',solo=t==='m'
 const [first,last]=[examples[0],examples.at(-1)]
 const stats=art?[[c,en?'distinct titles':'títulos distintos'],[m,en?'medium descriptions':'descripciones de técnica']]:solo?[[c,en?'programmes':'programas'],[m,en?'composer credits':'créditos de composición']]:[[c,en?'programmes with pairings':'programas con otras obras'],[m,en?'different pairings':'combinaciones distintas']]
 const lead=art?(en?'How would you sequence the work of '+n+'? Start with these '+examples.length+' records from the MoMA collection, arranged by the first year in each date.':'¿Cómo ordenarías la obra de '+n+'? Empieza por estas '+examples.length+' fichas de la colección del MoMA, ordenadas por el primer año de cada fecha.'):solo?(en?'What did '+n+' perform with the New York Philharmonic? These programmes give you a starting point for selecting repertoire for your own press kit.':'¿Qué interpretó '+n+' con la Filarmónica de Nueva York? Estos programas te sirven de referencia para elegir qué repertorio destacar en tu dossier.'):
 (en?'What else appeared alongside this work? From '+counts[0].slice(0,4)+' to '+counts[1].slice(0,4)+', these New York Philharmonic programmes offer several ways to introduce it to an audience.':'¿Con qué otras obras se programó? Entre '+counts[0].slice(0,4)+' y '+counts[1].slice(0,4)+', estos programas de la Filarmónica de Nueva York ofrecen varias formas de presentarla al público.')
 const grid=examples.map((r:any[])=>{
  const [date,artist,title,q,id,v,w,h]=r
  const txt=art?[title,q,w&&h?w+' × '+h+' cm ('+(en?'width × height':'ancho × alto')+')':''].filter(Boolean).join(' · '):[date,v,solo?q:q+(en?' shared programme'+(q===1?'':'s'):q===1?' programa compartido':' programas compartidos')].filter(Boolean).join(' · ')
  return '<li><div><h3>'+esc(art?artist:artist+' · '+title)+'</h3>'+para(txt)+'</div>'+link(sourceUrl(art,art?v:id),art?(en?'MoMA record':'Ficha del MoMA'):(en?'View programme':'Ver programa'))+'</li>'
 }).join('')
 let comparison='',task='',limit='',caption=''
 if(art){
  const diff=examples.find((e:any[])=>e[3]!==first[3])||last
  const sized=examples.filter((e:any[])=>e[6]&&e[7]).sort((l:any[],r:any[])=>l[6]*l[7]-r[6]*r[7])
  const scale=sized.length>1?sized.at(-1)[6]*sized.at(-1)[7]/(sized[0][6]*sized[0][7]):1
  comparison=first[3]!==diff[3]?(en?'Compare the medium used for “'+first[1]+'” ('+first[3]+') with “'+diff[1]+'” ('+diff[3]+'). Would a shift in materials make a stronger opening than chronology?':'Compara la técnica de «'+first[1]+'» ('+first[3]+') con la de «'+diff[1]+'» ('+diff[3]+'). ¿Funcionaría mejor abrir con el cambio de materiales que con el orden cronológico?'):(en?'“'+first[1]+'” and “'+last[1]+'” share the medium “'+first[3]+'”. Open both records and identify a change that the medium alone cannot explain.':'«'+first[1]+'» y «'+last[1]+'» comparten la técnica «'+first[3]+'». Abre ambas fichas y busca una diferencia que la técnica por sí sola no explique.')
  if(scale>=1.2)comparison+=en?' Among the examples with measurements, the footprint of “'+sized.at(-1)[1]+'” on a flat page is about '+scale.toFixed(1)+' times that of “'+sized[0][1]+'” at the same scale.':' Entre los ejemplos con medidas, el rectángulo de «'+sized.at(-1)[1]+'» ocuparía unas '+scale.toFixed(1).replace('.',',')+' veces el de «'+sized[0][1]+'» a la misma escala.'
  task=en?'Choose a lead work and give a curator one reason to open the next record. Apply that order to three works of your own.':'Elige una obra de apertura y dale a un curador una razón para abrir la siguiente ficha. Aplica ese orden a tres obras tuyas.'
  limit=en?'Sample of dated, individually credited, catalogued works with a linked record and medium. One record per distinct title, even when titles recur. Counts describe the filtered data only.':'Selección de fichas catalogadas con fecha, un crédito de autor, técnica y enlace. Una ficha por título distinto, aunque un título se repita. Los recuentos se limitan a la muestra filtrada.'
  caption=en?'Portfolio sequence':'Secuencia de portafolio'
 }else if(solo){
  const other=examples.find((e:any[])=>e[1]!==first[1])||last
  comparison=en?'Begin with “'+first[2]+'” ('+first[1]+') and follow it with “'+other[2]+'” ('+other[1]+'). What changes in the role of the performer? The most frequent composer credit in this sample is '+counts[0][0]+' ('+counts[0][1]+' work and programme entries, including ties).':'Empieza por «'+first[2]+'» ('+first[1]+') y sigue con «'+other[2]+'» ('+other[1]+'). ¿Qué cambia en el papel del intérprete? Un crédito de composición destacado en la muestra es '+counts[0][0]+' ('+counts[0][1]+' registros de obra y programa).'
  task=en?'Write a two-line programme pitch in this order, then reverse the examples. Which version better serves a first-time listener? Record the running time of your own selections.':'Escribe una propuesta de programa de dos líneas en ese orden y luego inviértelo. ¿Qué versión orienta mejor a quien escucha por primera vez? Cronometra tu selección.'
  limit=en?'Selected soloist or assisting artist credits, grouped by the name in the archive. One example per programme and work in the list. A credit can be for an excerpt. Dates refer to the first performance of each programme.':'Créditos de solista o artista colaborador agrupados por nombre de archivo. La lista evita repetir obras y programas. Puede tratarse de fragmentos. La fecha corresponde a la primera función del programa.'
  caption=en?'Repertoire samples':'Ejemplos de repertorio'
 }else{
  comparison=en?'The pairing with “'+first[2]+'” ('+first[1]+') appears in '+first[3]+(first[3]===1?' programme':' programmes')+' in this sample. Compare the programme dated '+first[0]+' with the one dated '+last[0]+' featuring “'+last[2]+'”. Which piece would you mention first in a season announcement?':'La combinación con «'+first[2]+'» ('+first[1]+') figura en '+first[3]+(first[3]===1?' programa':' programas')+' de esta muestra. Compara el programa del '+first[0]+' con el del '+last[0]+' que contiene «'+last[2]+'». ¿Qué pieza mencionarías primero al anunciar la temporada?'
  task=en?'Draft two programme descriptions, one for subscribers and one for newcomers. Give each a specific reason to hear both works together.':'Redacta dos presentaciones del programa, una para abonados y otra para quienes vienen por primera vez. Da a cada grupo una razón concreta para escuchar las dos obras juntas.'
  limit=en?'Frequent pairings, one per composer credit. The link opens one example. Entries may include excerpts. A shared programme does not imply consecutive performance, popularity or sales.':'Combinaciones frecuentes, una por crédito de composición. El enlace abre un ejemplo. Pueden incluirse fragmentos. Compartir programa no implica orden consecutivo, popularidad ni ventas.'
  caption=en?'Works on the same programme':'Obras en el mismo programa'
 }
 const body='<dl class="stats">'+stats.map(([v,s])=>'<div><dt>'+esc(s)+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'+section(caption,'<ol class="examples">'+grid+'</ol>'+note(limit))+section(en?'An exercise for your project':'Ejercicio para tu proyecto',para(comparison)+para(groups[k][2+a])+para(task)+worksheet(art?(en?['Opening work','Link to the next work','Curatorial question']:['Obra de apertura','Relación con la siguiente obra','Pregunta curatorial']):solo?(en?['First selection and duration','Contrast and duration','Booking pitch']:['Primera pieza y duración','Contraste y duración','Propuesta de contratación']):(en?['Pairing','Subscriber copy','First-time visitor copy']:['Pareja de obras','Texto para abonados','Texto para nuevos públicos']),en))+attribution(en,art)
 return {lead,body}
}
