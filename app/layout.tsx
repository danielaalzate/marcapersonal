import { headers } from "next/headers"
import "./globals.css"
import "./home.css"
import {homeMeta} from "./meta"
export const metadata=homeMeta(false)
export default async function RootLayout({children}:Readonly<{children:React.ReactNode}>){
 const en=(await headers()).get('x-site-language')==="en"
 const person={"@type":"Person","@id":"https://danielaalzate.com/#perfil",name:"Daniela Alzate Afanador",url:"https://danielaalzate.com/#perfil",image:"https://danielaalzate.com/daniela-profile.png",jobTitle:en?"Arts marketing consultant":"Consultora de marketing cultural",sameAs:["https://www.linkedin.com/in/daniela-alzate-afanador-840a89a5/"]}
 const structuredData={"@context":"https://schema.org","@graph":[person,{"@type":"Organization","@id":"https://danielaalzate.com/#studio",name:"Daniela Alzate Studio",alternateName:"D.A.A.",url:"https://danielaalzate.com/",telephone:"+34624463748",areaServed:["ES","CO"],founder:{"@id":person["@id"]},description:homeMeta(en).description},{"@type":"WebSite",url:"https://danielaalzate.com/",name:"Daniela Alzate",inLanguage:["es","en"],publisher:{"@id":"https://danielaalzate.com/#studio"}}]}
 return <html lang={en?"en":"es"}><body>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}}/>
 {children}
 <script defer src="/measure.js"/>
 <script
      type="module"
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon='{"token":"4a003a6401904b2fa13cde6cd1cac83d"}'
    />
  </body></html>;
}
