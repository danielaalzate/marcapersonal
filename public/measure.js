(()=>{
 const id=""
 if(!id)return
 const en=document.documentElement.lang==="en"
 const key="daa-metrics-v1"
 let choice=""
 try{choice=localStorage.getItem(key)||""}catch{}
 function enable(){
   if(document.getElementById("daa-ga"))return
   window.dataLayer=window.dataLayer||[]
   function gtag(){window.dataLayer.push(arguments)}
   gtag("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"})
   gtag("js",new Date())
   gtag("config",id,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:document.referrer.split(/[?#]/)[0],cookie_expires:15552000})
   const script=document.createElement("script")
   script.id="daa-ga";script.async=true;script.src="https://www.googletagmanager.com/gtag/js?id="+id
   document.head.appendChild(script)
   document.addEventListener("click",ev=>{
     const node=ev.target.closest("a,button")
     if(!node||choice!=="yes")return
     const event=node.matches('a[href^="https://wa.me/"]')?"whatsapp_click":node.matches('[data-download]')?"worksheet_download":node.matches('a[href*="/servicios/"],a[href*="/services/"]')?"service_view_click":""
     if(event)gtag("event",event,{content_language:en?"en":"es",content_group:location.pathname.split('/')[2]||"home",transport_type:"beacon"})
   })
 }
 const f=document.querySelector("footer")
 if(!f)return
 const options=document.createElement("button")
 options.style.cssText="color:inherit;font:inherit;background:transparent;text-decoration:underline;padding:8px;cursor:pointer;margin:0;border:0"
 options.type="button";options.textContent=en?"Analytics preferences":"Preferencias de analítica";f.appendChild(options)
 const panel=document.createElement("aside")
 panel.id="daa-measure"
 panel.setAttribute("aria-label",options.textContent)
 panel.style.cssText="position:fixed;bottom:15px;left:3vw;background:white;color:#182832;z-index:90;border:1px solid #245f86;box-shadow:0 6px 25px #18283223;max-width:min(400px,calc(97vw - 83px));max-height:70svh;overflow:auto;padding:16px;font:15px/1.45 Helvetica,Arial,sans-serif"
 panel.append(en?"May I use Google Analytics cookies to measure visits, downloads and WhatsApp clicks? You can change your choice in the footer. ":"¿Aceptas cookies de Google Analytics para medir visitas, descargas y clics en WhatsApp? Puedes cambiar tu elección en el pie de página. ")
 const more=document.createElement("a")
 more.href="https://policies.google.com/technologies/partner-sites";more.textContent=en?"Details":"Más información";more.style.textDecoration="underline"
 panel.append(more,document.createElement('br'))
 for(const [v,text] of [["no",en?"Decline":"Rechazar"],["yes",en?"Accept":"Aceptar"]]){
   const b=document.createElement("button")
   b.style.cssText="background:#820042;color:white;font:600 14px Helvetica,Arial,sans-serif;padding:12px;margin:10px 8px 0 0;cursor:pointer;border:none"
   b.type="button";b.textContent=text
   b.onclick=()=>{
     choice=v
     try{localStorage.setItem(key,v)}catch{}
     panel.hidden=true
     if(v==="yes"){enable();return}
     if(document.getElementById("daa-ga")){
       window["ga-disable-"+id]=true
       for(const cookie of document.cookie.split(";")){
          const k=cookie.split("=")[0].trim()
          if(/^_ga($|_)/.test(k))for(const suffix of ["",";domain=danielaalzate.com",";domain="+location.hostname])document.cookie=k+"=;Max-Age=0;path=/"+suffix
       }
       location.reload()
     }
   }
   panel.appendChild(b)
 }
 options.onclick=()=>{panel.hidden=false;panel.querySelector("button").focus()}
 panel.hidden=!!choice
 document.body.appendChild(panel)
 if(choice==="yes")enable()
})()
