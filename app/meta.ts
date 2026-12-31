import {icons} from "../library/brand"
import type {Metadata} from "next"
export function homeMeta(en:boolean):Metadata {
 const title=(en?"Web design and marketing for arts and culture":"Diseño web y marketing para las artes y la cultura")+" | Daniela Alzate"
 const description=en?"Websites, press kits, portfolios and audience development for artists, historians, architects and cultural organisations in Spain and Colombia.":"Diseño web, EPK, portafolios y marketing cultural para artistas, historiadores, estudios de arquitectura y organizaciones de España y Colombia."
 const url="https://danielaalzate.com"+(en?"/en":"/")
 const images=["https://danielaalzate.com/og.png"]
 return {title,description,metadataBase:new URL("https://danielaalzate.com"),alternates:{canonical:url,languages:{es:"https://danielaalzate.com/",en:"https://danielaalzate.com/en","x-default":"https://danielaalzate.com/"}},icons,openGraph:{url,title,description,images,type:"website",locale:en?"en_GB":"es_ES"},twitter:{card:"summary_large_image",title,description,images}}
}
