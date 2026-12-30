import {library,pathFor} from "../library/editorial"
import {hub,atlas,wa} from "../library/topics"
const qa=[
 ["¿Qué necesito para empezar mi web?","Un objetivo, una selección de tu trabajo y un contacto. Si aún no tienes textos o identidad visual, en la primera conversación decidimos qué preparar y qué puedo desarrollar contigo.","What do I need to start a website?","A goal, a selection of your work and a contact. If you have no copy or visual identity yet, we can decide what to prepare and what I can develop with you."],
 ["¿Qué incluye el EPK de un músico?","Una presentación breve, grabación en directo, repertorio, formación, fotos acreditadas y contacto de contratación. Podemos añadir una ficha técnica y una versión para descargar.","What goes into a musician’s EPK?","A short introduction, live recording, repertoire, line-up, credited photos and booking contact. We can add a technical sheet and a downloadable version."],
 ["¿Puedes ayudarme a llegar a galerías o a conseguir encargos?","Sí. Seleccionamos las obras o proyectos que mejor encajan con el público que buscas y diseñamos un portafolio que facilite pedir un catálogo o proponerte una reunión.","Can you help me reach galleries or attract commissions?","Yes. We select work that fits your intended audience and build a portfolio that makes it easy to request a catalogue or propose a meeting."],
 ["¿Trabajas con teatros y festivales después del diagnóstico?","Sí. Puedo acompañar la ejecución con mi equipo, desde campañas de venta y abonos hasta segmentación de públicos, patrocinios y automatización de comunicaciones.","Do you work with venues after the initial review?","Yes. My team and I can support ticket campaigns, subscriptions, audience segmentation, sponsorship and automated communications."],
 ["¿También gestionas Instagram y TikTok?","Sí. Podemos definir un calendario, preparar publicaciones y gestionar ambos canales. Elegimos una acción que medir, como las consultas por una obra o las reservas de clases de prueba.","Do you manage Instagram and TikTok?","Yes. We can plan, produce and manage both channels. We choose a measurable action, such as enquiries about artwork or trial class bookings."],
 ["¿Dónde trabajas y cómo es la primera conversación?","Trabajo desde Gandía, en la Comunidad Valenciana, con proyectos en España y Colombia. La primera conversación por WhatsApp es gratuita. Cuéntame qué haces y qué te gustaría conseguir.","Where are you based and how do we start?","I work from Gandía in the Valencia region, with projects in Spain and Colombia. Our first conversation on WhatsApp is free. Tell me what you do and what you want to achieve."]
]
export function Learn({en,services=false}:{en:boolean,services?:boolean}){
 const ps=library.map(pair=>pair[+en])
 const active=services?ps.filter(p=>p.t==="s"):["what","how","template","book","find","five","three","mayor"].map(id=>ps.find(p=>p.id===id)!)
 return <section className={"learn "+(services?"expertise":"")} id={services?"especialidades":"recursos"}>
 <div><p className="eyebrow">{services?(en?"WORK WITH ME":"TRABAJA CONMIGO"):(en?"RESOURCES":"RECURSOS")}</p>
 <h2>{services?(en?<>What do you want <em>to achieve?</em></>:<>¿Qué quieres <em>conseguir?</em></>):(en?<>Ideas for your <em>next project.</em></>:<>Ideas para tu <em>próximo proyecto.</em></>)}</h2>
 <p>{services?(en?"Choose your goal. We can work on a single deliverable or collaborate over several months.":"Elige el punto de partida. Podemos resolver una necesidad puntual o trabajar juntos durante varios meses."):(en?"Use a template, explore real programmes or follow a guide to prepare your next pitch.":"Completa una plantilla, explora programas reales o sigue una guía para preparar tu próxima propuesta.")}</p>
 {!services&&<a className="button button-primary" href={hub(en)}>{en?"Browse all resources":"Ver todos los recursos"}</a>}</div>
 <div>{active.map(p=><a className="row-link" key={p.id} href={pathFor(p,en)}>{p.title}</a>)}
 {!services&&<a className="row-link" href={atlas(en)}>{en?"Cultural atlas · 4,000 studies":"Atlas cultural · 4.000 estudios"}</a>}</div>
 </section>
}
export function FAQ({en}:{en:boolean}){
 const i=en?2:0
 return <section className="learn" id="faq"><div><p className="eyebrow">FAQ</p><h2>{en?<>Frequently asked <em>questions.</em></>:<>Preguntas <em>frecuentes.</em></>}</h2><a href={wa(en,en?"Frequently asked questions":"Preguntas frecuentes")} className="row-link">{en?"Ask me on WhatsApp":"Pregúntame por WhatsApp"}</a></div>
 <div>{qa.map(q=><details key={q[0]}><summary>{q[i]}</summary><p>{q[i+1]}</p></details>)}</div></section>
}
