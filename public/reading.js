const en=document.documentElement.lang==='en'
const form=document.querySelector('.sheet')
if(form){
  form.closest('article').classList.add('has-sheet')
  const title=document.querySelector('h1').textContent
  const fields=[...form.querySelectorAll('textarea')]
  for(const field of fields){
    const value=document.createElement('span')
    value.className='print-answer'
    field.after(value)
    field.addEventListener('input',()=>{value.textContent=field.value})
  }
  form.addEventListener('submit',e=>e.preventDefault())
  form.querySelector('[data-print]').onclick=()=>window.print()
  form.querySelector('[data-download]').onclick=()=>{
    const lines=fields.map(f=>f.parentElement.firstChild.textContent+'\n'+(f.value||'__________________________'))
    const text=[title,...lines,'Daniela Alzate Studio · '+location.origin+location.pathname].join('\n\n')
    const url=URL.createObjectURL(new Blob(['\ufeff',text],{type:'text/plain;charset=utf-8'}))
    const a=document.createElement('a')
    a.href=url
    a.download=location.pathname.split('/').pop()+'.txt'
    a.click()
    setTimeout(()=>URL.revokeObjectURL(url),2000)
  }
}
const search=document.querySelector('[type=search]')
if(search){
 const strip=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 const items=[...document.querySelectorAll('.directory li')]
 search.oninput=()=>{
    const q=strip(search.value.trim())
    let count=0
    for(const item of items){item.hidden=!strip(item.textContent).includes(q);if(!item.hidden)count++}
    document.querySelector('output').textContent=count+(en?' results':' resultados')
 }
}
