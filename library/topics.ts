export const groups:Record<string,string[]> = Object.fromEntries(`
architecture|Arquitectura|Architecture|Relaciona planta, sección y recorrido. Indica qué parte del proyecto resolviste y si llegó a construirse.|Connect plan, section and circulation. Label your contribution and state whether the project was built.
photography|Fotografía|Photography|Ordena tres imágenes por distancia al sujeto. Prueba si el cambio de escala se entiende sin leer el pie de foto.|Sequence three images by distance to the subject. Check whether a shift of scale reads without a caption.
drawing|Dibujo|Drawing|Pon el estudio junto a su soporte y añade un recorte donde se aprecie la presión de la línea.|Show the study with its support and include a detail where the pressure of the line is visible.
painting|Pintura|Painting|Alterna una vista frontal, una imagen en sala y un detalle de la superficie. Indica si las medidas incluyen marco.|Alternate a straight-on view, an installation shot and a surface detail. State whether dimensions include the frame.
etching|Aguafuerte|Etching|Distingue plancha, huella y papel. Identifica el estado de la estampa y la edición cuando tengas esos datos.|Separate plate, impression and paper. Specify the print state and edition when documented.
lithography|Litografía|Lithography|Explica las capas de color con un detalle. Separa el año de impresión del de publicación si difieren.|Use a detail to explain colour layers. Separate printing and publication dates when they differ.
prints|Obra gráfica|Prints|Diferencia una imagen individual de la carpeta a la que pertenece. Anota tiraje, soporte y taller si constan.|Distinguish a single print from its portfolio. Credit the edition, support and workshop where known.
watercolor|Acuarela|Watercolour|Muestra los bordes del papel y una ampliación de las veladuras. Señala si combinaste técnicas.|Show the edges of the sheet and a close-up of the washes. Identify any other media used.
books|Libros e ilustración|Books and illustration|Presenta cubierta, apertura y doble página. Distingue tu trabajo de ilustración del diseño y la edición.|Show cover, opening and spread. Separate illustration credits from design and publishing roles.
design|Diseño|Design|Abre con el uso previsto. Muestra un prototipo y el cambio que resolvió una dificultad del encargo.|Lead with the intended use. Show a prototype and the change that solved a constraint in the brief.
sculpture|Escultura|Sculpture|Incluye una vista lateral y otra con referencia de escala. Explica apoyo, peso y espacio de circulación.|Include a side view and a scale reference. Describe support, weight and clearance.
installation|Instalación|Installation|Dibuja el recorrido de una persona y distingue los elementos fijos de los que se adaptan al espacio.|Map a visitor’s route and distinguish fixed elements from site-specific adaptations.
film|Cine y vídeo|Film and video|Separa tráiler, copia de visionado y ficha de proyección. Indica duración, idiomas y acceso a subtítulos.|Separate trailer, screener and projection notes. Include runtime, languages and subtitle access.
piano|Piano|Piano|Identifica el instrumento disponible en la sala, el tiempo de prueba y quién afina. Separa recital y concierto con orquesta.|Identify the venue piano, soundcheck time and tuning arrangements. Separate recital and concerto programmes.
violin|Violín|Violin|Contrasta un pasaje lírico con otro de articulación rápida e indica si viajas con pianista.|Pair a lyrical excerpt with fast articulation and state whether a pianist travels with you.
viola|Viola|Viola|Elige un vídeo donde se perciba el registro medio dentro del conjunto. Añade el minuto de tu entrada.|Pick a video where the middle register is clear within the ensemble. Mark your entrance.
cello|Violonchelo|Cello|Muestra un plano que permita ver arco y mano izquierda. Detalla silla, apoyo de pica y transporte.|Show bow and left hand together. Specify chair, endpin support and transport.
flute|Flauta|Flute|Compara dos registros en una toma continua. Si cambias de instrumento, marca el cambio en la ficha.|Compare two registers in one take. Document any instrument changes in the stage notes.
brass|Metales|Brass|Destaca los contrastes de dinámica e incluye las necesidades de colocación y pausas entre piezas.|Highlight dynamic contrasts and include placement and rest requirements between pieces.
winds|Viento madera|Woodwinds|Elige un fragmento que permita escuchar ataque y fraseo. Identifica cada instrumento y sus cambios.|Choose an excerpt that reveals articulation and phrasing. Identify the instrument and any doubling.
percussion|Percusión|Percussion|Adjunta un plano de montaje. Separa el material que transportas del que solicitas a producción.|Attach a stage plot. Separate the gear you bring from the instruments the presenter must provide.
strings|Otras cuerdas|Other strings|Explica la afinación y el montaje. Añade una toma de sala que permita valorar la proyección acústica.|Explain tuning and setup. Add a recording from the audience to convey acoustic projection.
keys|Órgano y clave|Organ and harpsichord|Especifica registros, afinación y las adaptaciones que puedes hacer al instrumento de cada sala.|Specify registration, tuning and how you can adapt to each venue’s instrument.
soprano|Soprano|Soprano|Presenta un aria y un ejemplo de cámara por separado. Identifica el papel, el idioma y la versión interpretada.|List an aria and a chamber selection separately. Identify the role, language and version performed.
mezzo|Mezzosoprano y contralto|Mezzo-soprano and contralto|Distingue papeles escénicos, oratorio y recital. Indica en qué idioma está grabado cada ejemplo.|Separate stage roles, oratorio and recital. Note the language of each recording.
tenor|Tenor|Tenor|Combina texto y música en el ejemplo elegido. Incluye la escena completa para que se entienda la intención dramática.|Pair text and music in your selection. Include the full scene to convey dramatic intent.
baritone|Barítono|Baritone|Añade un fragmento de conjunto donde se reconozca tu personaje. Nombra a los demás intérpretes con su permiso.|Include an ensemble scene where your role is clear. Credit fellow performers with permission.
bass|Bajo|Bass|Señala un momento donde se perciba la dicción sobre el acompañamiento. Explica el contexto del personaje.|Mark a passage where diction carries over the accompaniment. Explain the character’s situation.
voice|Voz|Voice|Indica tonalidad, acompañamiento y condiciones de amplificación. Distingue grabación en directo y de estudio.|Specify key, accompaniment and amplification. Label live and studio recordings separately.
dance|Danza|Dance|Presenta un plano general que muestre desplazamientos. Indica superficie, dimensiones mínimas y tiempo de montaje.|Use a wide shot to show travel. Specify flooring, minimum dimensions and setup time.
concertos|Conciertos con solista|Concertos|Prueba dos formas de presentar al solista. Una empieza por su diálogo con la orquesta y la otra por el motivo de la invitación.|Try two introductions to the soloist. Lead with the dialogue with the orchestra in one and the reason for the invitation in the other.
symphonies|Sinfonías|Symphonies|Da al público una idea que pueda reconocer al volver a escucharla en otro movimiento. Verifica qué movimientos se interpretan.|Give listeners an idea they can recognise when it returns in another movement. Verify the movements being performed.
overtures|Oberturas|Overtures|Ensaya una apertura de programa que explique qué anticipa la pieza y cómo se relaciona con la siguiente.|Draft a programme opening that explains what the piece anticipates and how it relates to the next work.
suites|Suites y danzas|Suites and dances|Usa el gesto o el ritmo como punto de entrada. Distingue la suite de la obra escénica y concreta la selección.|Use movement or rhythm as the entry point. Distinguish the suite from the stage work and specify selections.
chamber|Música de cámara y arreglos|Chamber works and arrangements|Compara las plantillas y aclara si presentas la versión de cámara o un arreglo orquestal.|Compare forces and clarify whether the programme uses the chamber version or an orchestral arrangement.
choral|Música coral|Choral music|Identifica el texto cantado y prepara una sinopsis. Valora si el público necesita traducción o sobretítulos.|Identify the sung text and draft a synopsis. Consider whether the audience needs translations or surtitles.
orchestra|Otros programas de orquesta|Orchestral programmes|Escoge una pareja de obras y formula una pregunta de escucha. Comprueba instrumentación, versión y duración antes de anunciarla.|Pick a pairing and write a listening question. Check scoring, edition and timing before announcing it.
`.trim().split("\n").map(row=>{const [key,...pair]=row.split("|");return [key,pair]}));
export const label=(k:string,en:boolean)=>groups[k][Number(en)]
export const paths:Record<string,string[]>={
 a:["portafolios","portfolios"],m:["interpretes","performers"],r:["programacion","programming"],
 g:["guias","guides"],s:["servicios","services"],d:["plantillas","templates"],c:["comparativas","comparisons"],l:["listas","lists"],x:["experiencias","case-notes"] }
export const names:Record<string,string[]>={
 a:["Arte, diseño y arquitectura","Art, design and architecture"],m:["Intérpretes y repertorio","Performers and repertoire"],r:["Programación musical","Concert programming"],
 g:["Guías","Guides"],s:["Servicios","Services"],d:["Plantillas","Templates"],c:["Comparativas","Comparisons"],l:["Selecciones","Lists"],x:["Experiencia en teatros","Theatre experience"] }
export const origin="https://danielaalzate.com"
export const root=(en:boolean)=>en?"/en":"/"
export const hub=(en:boolean)=>en?"/en/resources":"/es/recursos"
export const atlas=(en:boolean)=>en?"/en/atlas":"/es/atlas"
export const basePath=(en:boolean,t:string)=>(["a","m","r"].includes(t)?atlas(en):en?"/en":"/es")+"/"+paths[t][Number(en)]
export const wa=(en:boolean,title:string)=>"https://wa.me/34624463748?text="+encodeURIComponent((en?"Hello Daniela, I’d like to discuss my project after reading “":"Hola Daniela, me gustaría hablar de mi proyecto después de leer «")+title+(en?"”.":"»."))
