/* English / Español toggle for the Premier Cutts site.
   How it works: the page is written in English. In Spanish mode this script swaps every
   piece of text (and alt / aria-label / placeholder / title) using the ES dictionary below,
   plus a few patterns for text the page builds on the fly (hours, dates, pickers).
   To fix a translation, edit the Spanish side of the line. Anything not listed stays English
   (names, product names, episode titles and client reviews are left in English on purpose). */
(function(){
"use strict";
const ES={
// Dec 10 home refresh
"Fades, line ups, beard work and classic cuts, done right at Sir Cutz Barbershop in Boynton Beach. Every cut on this site came out of my chair.":"Fades, line ups, barba y cortes clásicos, bien hechos en Sir Cutz Barbershop en Boynton Beach. Cada corte en este sitio salió de mi silla.",
"Quick facts":"Datos rápidos","Years behind the chair":"Años detrás de la silla","Age at first clippers":"Edad de su primera máquina","Sir Cutz on Booksy":"Sir Cutz en Booksy","YouTube channels":"Canales de YouTube",
"Pick your cut":"Elige tu corte","Straight from the chair":"Directo de la silla","Fresh off the channel":"Recién salido del canal","Never miss a fresh cut":"No te pierdas ningún corte",
"Pull up to Sir Cutz":"Pásate por Sir Cutz","Your chair is waiting":"Tu silla te espera","Ready for a":"¿Listo para un","fresh cut?":"corte fresco?",
"Book Carlos at Sir Cutz Barbershop on Booksy, or call the shop.":"Reserva con Carlos en Sir Cutz Barbershop por Booksy, o llama a la barbería.",
"Book your cut ›":"Reserva tu corte ›","Call 561-509-6635":"Llama al 561-509-6635",
"Holidays fill fast. Book early, book often ›":"Fiestas: reserva temprano y seguido ›","Close announcement":"Cerrar anuncio",
"↻ Tap":"↻ Toca","Book this ›":"Reservar este ›","See more like this":"Ver más así","See more shaves":"Ver más afeitados","Flip back":"Voltear","More photos coming soon":"Más fotos pronto",
// navigation & header
"Home":"Inicio","Haircuts":"Cortes","My Gear":"Mi equipo","Book a Cut":"Reservar","Work With Me":"Trabaja conmigo",
"Left a 5-star rating":"Dejó una calificación de 5 estrellas","Book":"Reservar","More":"Más","My Gear, Podcast + more":"Mi equipo, Podcast y más","Book a cut":"Reservar corte","Book a cut ›":"Reservar corte ›",
"Master barber · Content creator":"Maestro barbero · Creador de contenido","Premier Cutts home":"Inicio de Premier Cutts",
"Main":"Principal","More pages":"Más páginas","More: My Gear, Podcast, Work With Me":"Más: Mi equipo, Podcast, Trabaja conmigo",
"Switch to night theme":"Cambiar a modo noche","Switch to day theme":"Cambiar a modo día","Switch day or night theme":"Cambiar modo día o noche",
// home hero & cards
"Precision. Style. Confidence.":"Precisión. Estilo. Confianza.",
"A personal look at the craft, the creativity, and the tools that keep barbering moving forward. Built around real work, honest reviews, and the culture behind the chair.":"Una mirada personal al oficio, la creatividad y las herramientas que mantienen la barbería en movimiento. Hecho con trabajo real, reseñas honestas y la cultura detrás de la silla.",
"Explore haircuts":"Ver cortes","Watch":"Mira","Shop":"Compra","Listen":"Escucha",
"Videos, reviews & creator content":"Videos, reseñas y contenido","The clippers, trimmers and products on my station":"Las máquinas, trimmers y productos de mi estación","Conversations about the craft":"Conversaciones sobre el oficio",
// brands band
"For brands & companies":"Para marcas y empresas","Let's":"Trabajemos","work together":"juntos",
"Clipper, barber and grooming brands: I test gear in real cuts at Sir Cutz and review it honestly for two YouTube channels and Instagram.":"Marcas de máquinas, barbería y cuidado personal: pruebo el equipo en cortes reales en Sir Cutz y lo reseño con honestidad en dos canales de YouTube e Instagram.",
"Clipper & trimmer reviews":"Reseñas de máquinas y trimmers","In-shop product testing":"Pruebas de producto en la barbería","YouTube + Instagram":"YouTube + Instagram","Every sponsorship disclosed":"Todo patrocinio se declara",
"Email me ›":"Escríbeme ›","How I work with brands":"Cómo trabajo con marcas","Business inquiries":"Consultas de negocios","Copy email":"Copiar email","Email copied.":"Email copiado.","Select the address above to copy it.":"Selecciona la dirección de arriba para copiarla.",
// services & prices
"Services & prices":"Servicios y precios","Every photo is Carlos's own work. Tap a card to see more and book it.":"Cada foto es trabajo de Carlos. Toca una tarjeta para ver más y reservar.",
"Men's Regular Haircut":"Corte regular de caballero","Men's Haircut and Beard":"Corte de caballero y barba","Senior Haircut":"Corte para mayores","Kids Haircut":"Corte para niños","Hot Towel Shave":"Afeitado con toalla caliente","Lineup":"Lineup","Lineup with Beard":"Lineup con barba",
"Photo coming soon":"Foto próximamente","Premier Cutts · Barbershop":"Premier Cutts · Barbería","Price list":"Lista de precios",
"Sir Cutz Barbershop · 558 E Woolbright Rd, Boynton Beach.":"Sir Cutz Barbershop · 558 E Woolbright Rd, Boynton Beach.","Book online on Booksy, or call the shop at":"Reserva en línea en Booksy o llama a la barbería al",
// reviews
"Client reviews":"Reseñas de clientes","What clients say":"Lo que dicen los clientes","Real 5-star reviews for Carlos on Booksy. Sir Cutz is rated":"Reseñas reales de 5 estrellas para Carlos en Booksy. Sir Cutz tiene","5.0 on Booksy":"5.0 en Booksy","from 568 reviews.":"con 568 reseñas.",
"Previous reviews":"Reseñas anteriores","Next reviews":"Más reseñas","5 out of 5 stars":"5 de 5 estrellas",
"Had a cut with Carlos?":"¿Te cortaste con Carlos?","Leave him a review on Booksy or Google. It takes a minute and helps new clients find him.":"Déjale una reseña en Booksy o Google. Toma un minuto y ayuda a que nuevos clientes lo encuentren.",
"Review on Booksy ›":"Reseña en Booksy ›","See all reviews":"Ver todas las reseñas","Show fewer reviews":"Ver menos reseñas","Review on Google":"Reseña en Google",
// quiz
"Find your style":"Encuentra tu estilo","What cut fits you?":"¿Qué corte te queda?","A few quick taps and Carlos's pick for you, from his real work.":"Unos toques y Carlos te recomienda un corte, de su trabajo real.",
"Who's the cut for?":"¿Para quién es el corte?","Me":"Para mí","Adult cut":"Corte de adulto","My kid":"Mi hijo","12 and under":"12 años o menos","Senior":"Adulto mayor","Classic, comfortable cuts":"Cortes clásicos y cómodos",
"What's the hair like?":"¿Cómo es el cabello?","Straight or wavy":"Lacio u ondulado","Curly or coily":"Rizado o afro","Locs or braids":"Locs o trenzas","Short or thinning":"Corto o con poco pelo",
"What look are you after?":"¿Qué look buscas?","Clean & sharp":"Limpio y definido","Skin fade, crisp lines":"Skin fade, líneas marcadas","Textured top":"Textura arriba","Movement and volume":"Movimiento y volumen","Classic & polished":"Clásico y elegante","Side part, slick back, flat top":"Raya al lado, peinado atrás, flat top","Low-key & easy":"Sencillo y fácil","Low taper, easy to keep up":"Low taper, fácil de mantener",
"Beard work too?":"¿También barba?","Yes, shape it up":"Sí, perfílala","Lineup and sculpt":"Lineup y forma","No beard work":"Sin barba",
"Carlos's pick for you":"La recomendación de Carlos","Book it as":"Resérvalo como","Book this ›":"Reservar este ›","See more like it":"Ver más así","↺ Start over":"↺ Empezar de nuevo","‹ Back":"‹ Atrás",
// youtube band & page
"Latest on YouTube":"Lo último en YouTube","Latest upload":"Último video","Subscribe":"Suscríbete","All videos":"Todos los videos","Latest uploads":"Últimos videos","Short clips":"Clips cortos",
"Always plays the newest video on the channel":"Siempre reproduce el video más nuevo del canal","On YouTube":"En YouTube","Watch YouTube":"Ver YouTube","Watch videos":"Ver videos","Watch on YouTube":"Ver en YouTube","YouTube ›":"YouTube ›",
"Barbering, cut breakdowns and clipper reviews.":"Barbería, cortes explicados y reseñas de máquinas.","Tech, gear and desk setups.":"Tecnología, equipo y setups de escritorio.","Fresh cuts from the chair, daily.":"Cortes frescos desde la silla, a diario.",
"Two channels under Premier Cut Production. Hit subscribe to join the community.":"Dos canales bajo Premier Cut Production. Suscríbete y únete a la comunidad.",
"Follow":"Seguir","Visualizer style":"Estilo del visualizador","Bars":"Barras","Glow line":"Línea de luz","Full screen":"Pantalla completa",
// instagram & connect
"On Instagram":"En Instagram","Fresh cuts from the chair":"Cortes frescos desde la silla","Latest posts":"Últimas publicaciones","Follow @premier_cutts":"Seguir a @premier_cutts","Haircut by Carlos P. on Instagram":"Corte de Carlos P. en Instagram",
"Connect":"Conecta","Follow the work":"Sigue el trabajo","New cuts, clipper reviews and gear breakdowns every week. Subscribe and follow so you never miss one.":"Cortes nuevos, reseñas de máquinas y equipo cada semana. Suscríbete y síguenos para no perderte nada.",
"Scan to follow":"Escanea para seguir","Open @premier_cutts on Instagram with your phone camera.":"Abre @premier_cutts en Instagram con la cámara de tu teléfono.","Scan to subscribe":"Escanea para suscribirte","Open the Premier Cutts channel on YouTube with your phone camera.":"Abre el canal Premier Cutts en YouTube con la cámara de tu teléfono.",
"Copy site link":"Copiar enlace del sitio","Link copied — share it with a friend.":"Enlace copiado: compártelo con un amigo.","Instagram QR code for @premier_cutts":"Código QR de Instagram para @premier_cutts",
"Open @premier_cutts on Instagram":"Abrir @premier_cutts en Instagram","Open @premiercutts22 on YouTube":"Abrir @premiercutts22 en YouTube",
// meet / about
"Over 30 years behind the chair.":"Más de 30 años detrás de la silla.","First clippers at 11.":"Primera máquina a los 11.","The craft.":"El oficio.","The culture.":"La cultura.","Bringing barbering back to the basics.":"Llevando la barbería de vuelta a lo básico.",
"Master barber · Sir Cutz Barbershop":"Maestro barbero · Sir Cutz Barbershop","See the work":"Ver el trabajo","Explore my work":"Ver mi trabajo","Carlos Peguero, master barber, arms crossed in the shop":"Carlos Peguero, maestro barbero, de brazos cruzados en la barbería",
// map / find the shop
"Find the shop":"Encuentra la barbería","Get directions":"Cómo llegar","Google Maps":"Google Maps","Apple Maps":"Apple Maps","Phone:":"Teléfono:","Map of Sir Cutz Barbershop on East Woolbright Road":"Mapa de Sir Cutz Barbershop en East Woolbright Road",
// haircuts page
"The work":"El trabajo","Every cut here is by Carlos P. Filter by style, tap a photo to see it full size.":"Cada corte aquí es de Carlos P. Filtra por estilo y toca una foto para verla en grande.",
"All Cuts":"Todos","Fades":"Fades","Beard Work":"Barba","Textured Cuts":"Con textura","Classic Styles":"Clásicos","Hot Towel Shaves":"Toalla caliente","Kids":"Niños","Seniors":"Mayores",
"See more on Instagram":"Ver más en Instagram","Close":"Cerrar","Previous photo":"Foto anterior","Next photo":"Foto siguiente","Cut by Carlos P.":"Corte de Carlos P.",
"Flat top":"Flat top","Curly top & mid skin fade":"Rizos arriba y mid skin fade","Drop fade":"Drop fade","Burst fade":"Burst fade","High skin fade":"High skin fade","Mid to high skin fade":"Skin fade medio a alto","High top fade":"High top fade","Skin fade":"Skin fade","High top":"High top","Curly drop fade":"Drop fade en rizos",
"Textured crop & beard":"Crop con textura y barba","Skin fade & beard":"Skin fade y barba","Lineup & beard":"Lineup y barba","Razor lineup & beard":"Lineup con navaja y barba","Braids & beard":"Trenzas y barba",
"Curly burst fade":"Burst fade en rizos","Twisted locs & taper":"Locs torcidos y taper","Locs & taper":"Locs y taper","Locs razor taper":"Locs con taper a navaja","Braids & hard part":"Trenzas y raya marcada","Waves & taper":"Waves y taper",
"Slick back & side part":"Peinado atrás y raya al lado","Low taper, textured top":"Low taper con textura arriba","Straight razor shave":"Afeitado con navaja","Hot towel & steam":"Toalla caliente y vapor",
"Star design":"Diseño de estrella","Braids & fade":"Trenzas y fade","Kids crop & part":"Crop infantil con raya","Senior cut & beard":"Corte de mayor y barba","Fade with a design":"Fade con diseño",
"Carlos giving a hot towel shave, steam rising":"Carlos dando un afeitado con toalla caliente, con vapor",
"Carlos Peguero finishing a low taper fade and beard":"Carlos Peguero terminando un low taper fade y barba","Carlos Peguero finishing a client's low taper fade and beard":"Carlos Peguero terminando el low taper fade y la barba de un cliente",
"Carlos Peguero giving a hot towel treatment":"Carlos Peguero dando un tratamiento con toalla caliente","Carlos Peguero styling a textured mullet with a drop fade":"Carlos Peguero peinando un mullet con textura y drop fade","Carlos Peguero lining up a client's hairline":"Carlos Peguero perfilando la línea de un cliente",
// gear page
"My gear":"Mi equipo","The tools on my station every day, plus the clippers I've been testing for the channel. Tap through to Amazon to check today's price.":"Las herramientas de mi estación todos los días, más las máquinas que he probado para el canal. Toca para ver el precio de hoy en Amazon.",
"All":"Todo","Clippers":"Máquinas","Trimmers":"Trimmers","Shavers":"Afeitadoras","Dryers":"Sopladores","Products":"Productos","Station gear":"Estación",
"Everything":"Todo","In my kit":"En mi kit","Tested on the channel":"Probado en el canal","Tested":"Probado","Everyday pick":"Uso diario","Station essential":"Esencial de estación",
"View on Amazon ›":"Ver en Amazon ›","View":"Ver","As an Amazon Associate I earn from qualifying purchases. Buying through these links supports the channel at no extra cost to you.":"Como Afiliado de Amazon gano con las compras que califican. Comprar con estos enlaces apoya el canal sin costo extra para ti.",
"Clipper":"Máquina","Trimmer":"Trimmer","Shaver":"Afeitadora","Dryer":"Soplador","Product":"Producto","Cordless":"Inalámbrica","Corded":"Con cable","Cord/Cordless":"Cable/Inalámbrica","Blade":"Cuchilla",
// clipper picker
"Clipper picker":"Elige tu máquina","Which clipper should I buy?":"¿Qué máquina debo comprar?","Three quick taps and I'll point you to a clipper from my own kit or one I've tested on the channel.":"Tres toques y te recomiendo una máquina de mi propio kit o una que probé en el canal.",
"Who's doing the cutting?":"¿Quién va a cortar?","Me, at home":"Yo, en casa","I'm learning to cut":"Estoy aprendiendo a cortar","I'm a working barber":"Soy barbero profesional",
"What matters most?":"¿Qué es lo más importante?","Cordless freedom":"Libertad inalámbrica","Power that never dies":"Potencia que no se acaba","Keeping it affordable":"Que sea económica",
"What will you use it for most?":"¿Para qué la usarás más?","Fades & blending":"Fades y difuminado","Taking off bulk":"Quitar volumen","Line-ups & details":"Lineups y detalles",
"My pick for you":"Mi recomendación para ti","Check today's price ›":"Ver el precio de hoy ›","Also worth a look · in my kit":"También vale la pena · en mi kit","Also worth a look · tested on the channel":"También vale la pena · probada en el canal",
"A solid all-rounder from my station.":"Una máquina completa de mi estación.","1 more tap to see my pick.":"1 toque más para ver mi recomendación.","2 more taps to see my pick.":"2 toques más para ver mi recomendación.","3 more taps to see my pick.":"3 toques más para ver mi recomendación.",
// podcast
"The podcast":"El podcast","Real talk from behind the chair":"Conversaciones reales detrás de la silla","Conversations about the craft: barbering, the tools, the business and the culture behind the chair.":"Conversaciones sobre el oficio: la barbería, las herramientas, el negocio y la cultura detrás de la silla.",
"Episodes":"Episodios","All episodes":"Todos los episodios","Watch the episode":"Mira el episodio","Watch the full episode":"Mira el episodio completo","New episode":"Episodio nuevo","Recording from the studio":"Grabando desde el estudio",
"What you do as a barber has all to do with your mindset. Listen above, or watch the full video on YouTube.":"Lo que haces como barbero tiene todo que ver con tu mentalidad. Escúchalo arriba o mira el video completo en YouTube. (Episodio en inglés.)",
"Tap play again to listen":"Toca play otra vez para escuchar","Play episode":"Reproducir episodio","Premier Talk cover art":"Portada de Premier Talk",
"Carlos at the mic in the neon studio":"Carlos en el micrófono en el estudio neón","Carlos at the mic, black and white":"Carlos en el micrófono, en blanco y negro","Carlos recording an episode at the barber-pole set":"Carlos grabando un episodio en el set del poste de barbero","Carlos talking through a point on the mic":"Carlos explicando una idea en el micrófono",
// book page
"Booking is through Booksy at Sir Cutz Barbershop. Pick your service here, then choose your day and time with Carlos on Booksy.":"Las reservas son por Booksy en Sir Cutz Barbershop. Elige tu servicio aquí y luego tu día y hora con Carlos en Booksy.",
"Pick a service":"Elige un servicio","Choose a time on Booksy":"Elige la hora en Booksy","Booksy shows Carlos's live openings and sends your confirmation and reminders.":"Booksy muestra los espacios disponibles de Carlos y te envía la confirmación y los recordatorios.",
"Your appointment":"Tu cita","Service":"Servicio","Barber":"Barbero","Where":"Dónde","Pay at the shop.":"Pagas en la barbería.","Book on Booksy ›":"Reservar en Booksy ›","Opens Booksy, where you pick your day and time.":"Abre Booksy, donde eliges tu día y hora.",
// hours
"This week's hours":"Horario de esta semana","Sir Cutz Barbershop · Boynton Beach":"Sir Cutz Barbershop · Boynton Beach","Next week":"La próxima semana","Closed":"Cerrado","Closed*":"Cerrado*","Closed now":"Cerrado ahora",
"Closed the first Monday of every month":"Cerrado el primer lunes de cada mes","Hours in Florida time. Live openings are on":"Horario de Florida. Los espacios disponibles están en",
"Closed for Christmas Day":"Cerrado por Navidad","Closed for New Year's Day":"Cerrado por Año Nuevo",
// rebook helper
"Stay sharp":"Siempre fresco","When should I come back?":"¿Cuándo debo volver?","Tell me how often you like a cut and I'll give you your next date, on a day I'm in the shop.":"Dime cada cuánto te gusta cortarte y te doy tu próxima fecha, en un día que estoy en la barbería.",
"Do you like your haircut weekly, bi-weekly, or once a month?":"¿Te gusta cortarte cada semana, cada dos semanas o una vez al mes?","Weekly":"Cada semana","Bi-weekly":"Cada dos semanas","Once a month":"Una vez al mes",
"When was your last cut?":"¿Cuándo fue tu último corte?","Date of your last cut":"Fecha de tu último corte","Pick how often you like your cut to see your date.":"Elige cada cuánto te gusta cortarte para ver tu fecha.",
"Your next cut":"Tu próximo corte","You're due":"Ya te toca","Book now":"Reserva ya","Add to calendar":"Agregar al calendario","Google Calendar":"Google Calendar",
// work with me
"Working with me":"Trabajar conmigo",
"Thank you for taking the time to read this. I'm Carlos Peguero, and I make videos under Premier Cut Production on two YouTube channels. PremierReviewer (":"Gracias por tomarte el tiempo de leer esto. Soy Carlos Peguero y hago videos bajo Premier Cut Production en dos canales de YouTube. PremierReviewer (",
") is where I review tech and gear and build out desk setups. Premier Cutts (":") es donde reseño tecnología y equipo y armo setups de escritorio. Premier Cutts (",
") is my barbering channel, where I focus on clippers and how they actually hold up in real cuts in the shop. Both channels are built on the same thing: honest, hands-on reviews for the people who take the time to watch them. I truly value that community and the trust that comes with it.":") es mi canal de barbería, donde me enfoco en las máquinas y cómo rinden de verdad en cortes reales en la barbería. Los dos canales se basan en lo mismo: reseñas honestas y prácticas para quienes se toman el tiempo de verlas. Valoro de verdad esa comunidad y la confianza que viene con ella.",
"If I work with a brand, it's because I've used the product myself, I believe in it, and I trust the people behind it to take care of their customers. Every sponsored video or segment is clearly disclosed. If I don't say a video is sponsored, it isn't. It's that simple.":"Si trabajo con una marca, es porque usé el producto yo mismo, creo en él y confío en que la gente detrás cuida a sus clientes. Todo video o segmento patrocinado se declara claramente. Si no digo que un video es patrocinado, no lo es. Así de simple.",
"What I'm really looking for are genuine, long-term working relationships.":"Lo que de verdad busco son relaciones de trabajo genuinas y a largo plazo.",
"If your brand shares those values, I'd love to hear from you. Send me an email and let's build something that serves the barbers and creators who trust us.":"Si tu marca comparte esos valores, me encantaría saber de ti. Envíame un email y construyamos algo que sirva a los barberos y creadores que confían en nosotros.",
"Brand partnerships":"Alianzas con marcas","Clipper & barber brands, let's work together":"Marcas de máquinas y barbería, trabajemos juntos",
"If you make clippers, trimmers, shavers or barber products, I'd love to hear from you. Every product gets tested in real cuts in the shop, and every sponsored video is clearly disclosed.":"Si fabricas máquinas, trimmers, afeitadoras o productos de barbería, me encantaría saber de ti. Cada producto se prueba en cortes reales en la barbería y todo video patrocinado se declara claramente.",
"Clipper, trimmer & shaver reviews on Premier Cutts":"Reseñas de máquinas, trimmers y afeitadoras en Premier Cutts","Gear and setup features on PremierReviewer":"Equipo y setups en PremierReviewer","In-shop product testing at Sir Cutz Barbershop":"Pruebas de producto en Sir Cutz Barbershop","Instagram content on @premier_cutts":"Contenido de Instagram en @premier_cutts",
"Email":"Email","Copy":"Copiar","Copy didn't work here, select the address above.":"No se pudo copiar aquí, selecciona la dirección de arriba.",
"Send a partnership inquiry":"Envía una propuesta","Brand / company":"Marca / empresa","Your name":"Tu nombre","What are you interested in?":"¿Qué te interesa?",
"Clipper / trimmer review":"Reseña de máquina / trimmer","Product testing in the shop":"Prueba de producto en la barbería","Sponsored video or segment":"Video o segmento patrocinado","Instagram content":"Contenido de Instagram","Long-term partnership":"Alianza a largo plazo","Something else":"Otra cosa",
"Message":"Mensaje","Tell me about the product and what you have in mind.":"Cuéntame del producto y lo que tienes en mente.","Write the email":"Escribir el email",
// footer
"Business inquiries: PremierCutProduction@gmail.com":"Consultas de negocios: PremierCutProduction@gmail.com",
"© Premier Cutts · All photos are original work by Carlos Peguero · Sir Cutz Barbershop, Boynton Beach":"© Premier Cutts · Todas las fotos son trabajo original de Carlos Peguero · Sir Cutz Barbershop, Boynton Beach",
"Thanks for the support! 🙌":"¡Gracias por el apoyo! 🙌","with Carlos P.":"con Carlos P."
};
const DAYS={Monday:"Lunes",Tuesday:"Martes",Wednesday:"Miércoles",Thursday:"Jueves",Friday:"Viernes",Saturday:"Sábado",Sunday:"Domingo"};
const DAY3={Mon:"Lun",Tue:"Mar",Wed:"Mié",Thu:"Jue",Fri:"Vie",Sat:"Sáb",Sun:"Dom"};
const MON={Jan:"ene",Feb:"feb",Mar:"mar",Apr:"abr",May:"may",Jun:"jun",Jul:"jul",Aug:"ago",Sep:"sep",Oct:"oct",Nov:"nov",Dec:"dic"};
const MONFULL={January:"enero",February:"febrero",March:"marzo",April:"abril",May:"mayo",June:"junio",July:"julio",August:"agosto",September:"septiembre",October:"octubre",November:"noviembre",December:"diciembre"};
const HOL={"Christmas Day":"Navidad","New Year's Day":"Año Nuevo"};
const WHY={"easy to use at home":"fácil de usar en casa","a good one to learn on":"buena para aprender","built for all-day shop work":"hecha para trabajar todo el día en la barbería","cordless":"inalámbrica","can run plugged in":"funciona conectada","budget-friendly":"económica","great for fades and blending":"ideal para fades y difuminado","takes off bulk":"quita volumen","made for line-ups and detail work":"hecha para lineups y detalles"};
const GAP={"every week":"cada semana","every 2 weeks":"cada dos semanas","once a month":"una vez al mes"};
const SVC_REV={"Men's Haircut":"Corte de caballero","Men's Haircut + Beard":"Corte de caballero y barba","Senior's Haircut":"Corte para mayores"};
const tt=s=>ES[s]!==undefined?ES[s]:s;
const date=s=>s.replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2})\b/g,(_,m,d)=>d+" "+MON[m]);
const dayDate=s=>{const m=s.match(/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\w{3}) (\d{1,2})$/);return m?DAYS[m[1]]+", "+m[3]+" "+MON[m[2]]:null};
const RULES=[
 [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{1,2}( – (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{1,2})?$/,s=>date(s)],
 [/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)$/,s=>DAYS[s]],
 [/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)$/,s=>DAY3[s]],
 [/^\w+day, \w{3} \d{1,2}$/,s=>dayDate(s)||s],
 [/^Open now · until (.+)$/,(s,m)=>"Abierto ahora · hasta las "+m[1]],
 [/^Opens today at (.+)$/,(s,m)=>"Abre hoy a las "+m[1]],
 [/^\* Closed (\w+), (\w{3} \d{1,2}): (.+)\.$/,(s,m)=>"* Cerrado el "+DAYS[m[1]].toLowerCase()+" "+date(m[2])+": "+(HOL[m[3]]||(m[3]==="Carlos takes the first Monday of every month off"?"Carlos descansa el primer lunes de cada mes":m[3]))+"."],
 [/^You like a fresh cut (.+), so this is your day\. I'm in the shop then\.$/,(s,m)=>"Te gusta cortarte "+(GAP[m[1]]||m[1])+", así que este es tu día. Ese día estoy en la barbería."],
 [/^Your next cut was due around (.+)\. Grab the next opening on Booksy\.$/,(s,m)=>"Tu próximo corte tocaba alrededor del "+(dayDate(m[1])||m[1])+". Reserva el próximo espacio en Booksy."],
 [/^On Booksy, choose "(.+)" with Carlos, then pick your time\.$/,(s,m)=>`En Booksy, elige "${m[1]}" con Carlos y luego tu hora.`],
 [/^Your email app should open with this ready to send\. If it doesn't, email (.+) directly\.$/,(s,m)=>`Tu app de correo debería abrirse con esto listo para enviar. Si no, escribe directo a ${m[1]}.`],
 [/^Highlights from (.+)$/,(s,m)=>"Lo mejor de "+m[1]],
 [/^Full episode · (.+)$/,(s,m)=>"Episodio completo · "+m[1]],
 [/^See all (\d+) reviews$/,(s,m)=>`Ver las ${m[1]} reseñas`],
 [/^Question (\d+) of (\d+)$/,(s,m)=>`Pregunta ${m[1]} de ${m[2]}`],
 [/^(.+) by Carlos P\.$/,(s,m)=>tt(m[1])+" por Carlos P."],
 [/^(.+) · Cut by Carlos P\. · Premier Cutts$/,(s,m)=>tt(m[1])+" · Corte de Carlos P. · Premier Cutts"],
 [/^Open (.+)$/,(s,m)=>ES[m[1]]!==undefined?"Abrir "+ES[m[1]]:s],
 [/^Play the latest (.+) upload$/,(s,m)=>"Reproducir el último video de "+m[1]],
 [/^Play (.+)$/,(s,m)=>"Reproducir "+m[1]],
 [/^(Clipper|Trimmer|Shaver|Dryer) · (.+)$/,(s,m)=>tt(m[1])+" · "+tt(m[2])],
 [/^(Men's Haircut \+ Beard|Men's Haircut|Senior's Haircut) · (\w{3}) (\d{4}) · Booksy$/,(s,m)=>SVC_REV[m[1]]+" · "+MON[m[2]]+" "+m[3]+" · Booksy"],
 [/^(January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})( · .*)?$/,(s,m)=>MONFULL[m[1]]+" "+m[2]+(m[3]||"").replace("Tap play to listen","Toca play para escuchar")],
 [/^Episode (\d+) · (\w+) (\d{4})$/,(s,m)=>`Episodio ${m[1]} · ${MONFULL[m[2]]||m[2]} ${m[3]}`],
 [/^(.+)\.$/,(s,m)=>{const parts=m[1].split(", ");if(!parts.length)return s;const out=parts.map((p,i)=>WHY[i?p:p.charAt(0).toLowerCase()+p.slice(1)]);if(out.some(x=>!x))return s;const j=out.join(", ");return j.charAt(0).toUpperCase()+j.slice(1)+"."}]
];
function es(raw){
  const lead=raw.match(/^\s*/)[0],trail=raw.match(/\s*$/)[0],s=raw.trim().replace(/\s+/g," ");
  if(!s)return raw;
  if(ES[s]!==undefined)return lead+ES[s]+trail;
  for(const [re,fn] of RULES){const m=s.match(re);if(m){const r=fn(s,m);if(r!==s)return lead+r+trail}}
  return raw;
}
// ---- apply / restore ----
let lang="en";const TXT=new WeakMap(),ATTRS=["alt","aria-label","placeholder","title"],SKIP=/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|CODE)$/;
const skipNode=el=>!el||el.closest("[data-noi18n],.rvtrack q,.rv q");
function doText(n){
  const p=n.parentElement;if(!p||SKIP.test(p.tagName)||skipNode(p))return;
  let r=TXT.get(n);const v=n.nodeValue;
  if(!r||(v!==r.es&&v!==r.en)){r={en:v,es:null};TXT.set(n,r)}
  if(lang==="es"){if(r.es===null)r.es=es(r.en);if(v!==r.es)n.nodeValue=r.es}
  else if(v!==r.en)n.nodeValue=r.en;
}
function doAttrs(el){
  if(skipNode(el))return;
  for(const a of ATTRS){if(!el.hasAttribute(a))continue;
    const k="data-en-"+a,v=el.getAttribute(a),saved=el.getAttribute(k),done=el.getAttribute("data-es-"+a);
    let en=saved;if(saved===null||(v!==done&&v!==saved)){en=v;el.setAttribute(k,en);el.removeAttribute("data-es-"+a)}
    if(lang==="es"){const t=es(en);el.setAttribute("data-es-"+a,t);if(v!==t)el.setAttribute(a,t)}else if(v!==en)el.setAttribute(a,en);
  }
}
function walk(root){
  if(root.nodeType===3){doText(root);return}
  if(root.nodeType!==1)return;
  doAttrs(root);
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let n;
  while(n=w.nextNode()){if(n.nodeType===3){if(n.nodeValue.trim())doText(n)}else doAttrs(n)}
}
let busy=false;
const mo=new MutationObserver(list=>{if(busy)return;busy=true;try{for(const m of list){
  if(m.type==="characterData")doText(m.target);
  else if(m.type==="attributes"){if(!m.attributeName.startsWith("data-"))doAttrs(m.target)}
  else m.addedNodes.forEach(walk)}}finally{busy=false}});
// keep the form's email in English for Carlos
document.querySelectorAll("#pt option").forEach(o=>{if(!o.hasAttribute("value"))o.value=o.textContent});
function set(l,save){
  lang=l;document.documentElement.lang=l;
  busy=true;walk(document.body);busy=false;
  const b=document.getElementById("lang");
  if(b){b.textContent=l==="es"?"EN":"ES";b.setAttribute("aria-label",l==="es"?"Switch to English":"Cambiar a español");b.setAttribute("data-noi18n","")}
  if(save)try{localStorage.setItem("pc-lang",l)}catch(e){}
}
mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS});
const b=document.getElementById("lang");if(b)b.onclick=()=>set(lang==="es"?"en":"es",true);
let saved=null;try{saved=localStorage.getItem("pc-lang")}catch(e){}
set(saved||((navigator.language||"").toLowerCase().startsWith("es")?"es":"en"),false);
})();
