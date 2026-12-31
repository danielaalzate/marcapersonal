import {origin} from "./topics"

export const baseLocation = {
  "@type":"City",
  name:"Gandía",
  alternateName:"Gandia",
  containedInPlace:{
    "@type":"AdministrativeArea",name:"La Safor",
    containedInPlace:{"@type":"AdministrativeArea",name:"Valencia",containedInPlace:{"@type":"Country",name:"España",identifier:"ES"}}
  }
}
export const markets=[
  {"@type":"Country",name:"España",identifier:"ES"},
  {"@type":"Country",name:"Colombia",identifier:"CO"}
]
export const studio = {
  "@type":"Organization","@id":origin+"/#studio",name:"Daniela Alzate Studio",alternateName:"D.A.A.",
  url:origin+"/",logo:origin+"/logo-segno-512.png",telephone:"+34624463748",areaServed:markets,location:baseLocation,
  founder:{"@id":origin+"/#perfil", "@type":"Person",name:"Daniela Alzate Afanador",url:origin+"/#perfil"},
  contactPoint:{"@type":"ContactPoint",contactType:"sales",telephone:"+34624463748",availableLanguage:["es","en"],url:"https://wa.me/34624463748"}
}
