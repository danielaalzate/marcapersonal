import {studio,baseLocation} from "../library/studio"
import { headers } from "next/headers"
import "./globals.css"
import "./home.css"
import {homeMeta} from "./meta"
export const metadata=homeMeta(false)
export default async function RootLayout({children}:Readonly<{children:React.ReactNode}>){
 const en=(await headers()).get('x-site-language')==="en"
 const person={"@type":"Person","@id":"https://danielaalzate.com/#perfil",name:"Daniela Alzate Afanador",url:"https://danielaalzate.com/#perfil",image:"https://danielaalzate.com/daniela-profile.png",workLocation:baseLocation,jobTitle:en?"Arts marketing consultant":"Consultora de marketing cultural",sameAs:["https://www.linkedin.com/in/daniela-alzate-afanador-840a89a5/"]}
 const structuredData={"@context":"https://schema.org","@graph":[person,{...studio,description:homeMeta(en).description},{"@type":"WebSite",url:"https://danielaalzate.com/",name:"Daniela Alzate",inLanguage:["es","en"],publisher:{"@id":"https://danielaalzate.com/#studio"}}]}
 return <html lang={en?"en":"es"}><head><link rel="stylesheet" href="/studio.css" /></head><body>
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
