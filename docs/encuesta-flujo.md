# Encuesta de diagnóstico digital: flujo de preguntas

Encuesta para dueños de negocio en Estados Unidos y México. Con las respuestas, Aphelion prepara un diagnóstico de su presencia digital.

- Español: `aphelion.mx/encuesta`
- Inglés: `aphelion.mx/survey`

Se usa de dos formas: el cliente la contesta solo desde un link, casi siempre en el celular, o una persona de ventas la llena con él en un iPad.

## Dónde está cada cosa

| Archivo | Qué tiene |
| --- | --- |
| `src/lib/survey-data.ts` | **Las preguntas, su orden y sus condiciones.** Casi cualquier cambio al flujo va aquí |
| `src/components/survey/Survey.tsx` | La interfaz: una pregunta por pantalla, borrador y envío |
| `src/components/survey/survey.css` | Estilos, todos dentro de `.svy` |
| `src/components/survey/dot-field.ts` | La malla de puntos del fondo |
| `src/routes/encuesta.tsx` | La ruta y sus metadatos |
| `src/lib/lang-url.ts` | El par `/encuesta` y `/survey` |
| `src/lib/survey-data.test.ts` | Pruebas del flujo |

Después de cambiar preguntas: `node scripts/survey-flow.mjs` actualiza esta guía y `bun test src/lib/survey-data.test.ts` revisa que nada se rompa.

## Cómo se comporta

- Una pregunta por pantalla. Si es de una sola opción, avanza sola con un toque. Con teclado no avanza sola.
- Casi todo se puede saltar. Solo son obligatorios el nombre de la empresa, el giro, el nombre de la persona y un teléfono o correo.
- Las preguntas cambian según el giro y las respuestas anteriores.
- El borrador se guarda en el navegador hasta que se envía.
- Al enviar usa `submitLead`, igual que el formulario de contacto: guarda el prospecto y avisa al equipo. Si falla, las respuestas no se pierden y se pueden mandar por WhatsApp.

## Qué no cambiar

1. **No preguntar dinero.** Ni ventas ni presupuesto. Incomoda y la gente abandona. Por eso se pregunta a qué porcentaje de su capacidad está vendiendo.
2. **No renombrar ni reutilizar los `id`** de preguntas u opciones. Otro sistema lee esas respuestas. Agregar nuevos sí se puede.
3. Todo texto va en español y en inglés, `[español, inglés]`, y debe sonar natural en los dos.
4. La versión pública debe sentirse de unos 3 minutos. Si entra una pregunta, hay que justificar cuál sale.
5. Nunca pedir contraseñas ni accesos.

## Qué conviene revisar

1. ¿Qué pregunta no cambia en nada el diagnóstico y se puede quitar?
2. ¿Qué falta para entender el negocio y qué conviene venderle más?
3. ¿El orden engancha? ¿Dónde es más probable que alguien abandone?
4. ¿Hay preguntas confusas, con jerga o que el dueño no sabría contestar?
5. ¿"A qué porcentaje de su capacidad están vendiendo" se entiende en todos los giros, o en algunos conviene preguntarlo distinto?
6. ¿Las plataformas y los rangos de volumen son correctos para cada giro?
7. ¿Faltan giros, o hay dos que conviene unir o separar?
8. ¿Qué pregunta debería aparecer solo según otra respuesta?

Para cada propuesta: qué cambia, por qué y qué pantalla se agrega o se quita.

<!-- GENERADO: no editar a mano desde aquí -->

## Recorrido completo

**Pública** = sale en `/encuesta` y `/survey`. **Solo equipo** = solo en la versión larga que se llena en persona.

### Empresa / Business

**Pantalla 1.1**

- `name` **¿Cómo se llama tu empresa?** / What's your business called?
  - Pública · texto corto · obligatoria

**Pantalla 1.2**

- `ind` **¿A qué se dedican?** / What do you do?
  - Pública · una opción · obligatoria
  - Ayuda: Según tu giro, ajustamos las siguientes preguntas.
  - Opciones: ver Giros
- `indx` **¿Cuál es tu giro?** / What is your industry?
  - Pública · texto corto
  - Aparece si `ind` es Otro

**Pantalla 1.3**

- `years` **¿Cuánto tiempo llevan operando?** / How long have you been operating?
  - Pública · una opción
  - Opciones: Menos de 1 año (Under 1 year) · 1 a 2 años (1 to 2 years) · 3 a 5 años (3 to 5 years) · 6 a 10 años (6 to 10 years) · Más de 10 años (Over 10 years)

**Pantalla 1.4**

- `area` **¿En qué ciudad y zona atienden?** / Which city and area do you serve?
  - Solo equipo · texto corto


### Operación / Operation

**Pantalla 2.1**

- `multi` **¿Tienen más de una sucursal?** / Do you have more than one location?
  - Pública · una opción
  - Opciones: Sí (Yes) · No

**Pantalla 2.2**

- `cap` **¿A qué porcentaje de su capacidad están vendiendo hoy?** / At what percentage of capacity are you selling today?
  - Pública · barra de 0 a 100%
  - Ayuda: 100% significa que ya no podrían atender a nadie más.
  - No aparece si `multi` es Sí

**Pantalla 2.3**

- `br` **¿A qué capacidad está vendiendo cada sucursal?** / At what capacity is each location selling?
  - Pública · lista de sucursales, cada una con su barra de 0 a 100%
  - Ayuda: Marca cuál es la principal. 100% significa que ya no podría atender a nadie más.
  - Aparece si `multi` es Sí

**Pantalla 2.4**

- `limit` **¿Qué les impide vender más hoy?** / What keeps you from selling more today?
  - Solo equipo · varias opciones
  - Opciones: Faltan clientes (Not enough customers) · Falta personal (Not enough staff) · Falta espacio (Not enough space) · Falta inventario (Not enough inventory) · Horarios flojos (Slow hours or days) · Se pierden contactos sin seguimiento (Leads lost without follow-up) · Compiten por precio (Competing on price)

**Pantalla 2.5**

- `team` **¿Cuántas personas trabajan en la empresa?** / How many people work in the business?
  - Pública · una opción
  - Opciones: 1 a 4 (1 to 4) · 5 a 14 (5 to 14) · 15 a 49 (15 to 49) · 50 o más (50 or more)

**Pantalla 2.6**

- `vol` **¿Cuántos clientes atienden en una semana normal?** / How many customers in a normal week?
  - Pública · una opción
  - Opciones: rangos, ver Giros

**Pantalla 2.7**

- `trend` **Comparado con el año pasado, el negocio va…** / Compared with last year, business is…
  - Pública · una opción
  - Opciones: Mejor (Better) · Igual (About the same) · Más bajo (Slower)

**Pantalla 2.8**

- `push` **¿Qué producto o servicio quieren vender más?** / Which product or service do you want to sell more of?
  - Pública · texto corto


### Presencia / Presence

**Pantalla 3.1**

- `social` **¿Qué redes sociales tienen activas?** / Which social networks are you active on?
  - Pública · varias opciones
  - Opciones: Instagram · Facebook · TikTok · YouTube · LinkedIn · Pinterest · X · Threads · Snapchat · Reddit · Nextdoor

**Pantalla 3.2**

- `gbp` **¿Tienen ficha de Google Business?** / Do you have a Google Business Profile?
  - Pública · una opción
  - Ayuda: Es la que aparece en Google Maps.
  - Opciones: Sí (Yes) · No · No sé (Not sure)
- `gr` **Calificación y reseñas en Google** / Google rating and reviews
  - Solo equipo · calificación y número de reseñas
  - Aparece si `gbp` es Sí

**Pantalla 3.3**

- `list` **¿En cuáles de estas plataformas aparecen?** / Which of these platforms are you on?
  - Pública · varias opciones
  - Ayuda: Estas son las que importan para tu giro.
  - Opciones: ver Giros
- `listx` **¿Alguna otra plataforma o directorio?** / Any other platform or directory?
  - Solo equipo · texto corto

**Pantalla 3.4**

- `ai` **Si alguien le pide una recomendación a ChatGPT, ¿aparecen ustedes?** / If someone asks ChatGPT for a recommendation, do you show up?
  - Pública · una opción
  - Opciones: Sí (Yes) · No · Nunca lo he revisado (I've never checked)


### Web / Web

**Pantalla 4.1**

- `web` **¿Tienen página web?** / Do you have a website?
  - Pública · una opción
  - Opciones: Sí (Yes) · En construcción (In progress) · No
- `url` **Link de la página** / Website link
  - Pública · texto corto
  - Aparece si `web` es Sí
- `dom` **¿Ya tienen un dominio registrado?** / Do you already own a domain?
  - Solo equipo · una opción
  - Aparece si `web` es No / En construcción
  - Opciones: Sí (Yes) · No · No sé (Not sure)

**Pantalla 4.2**

- `wtype` **¿Qué tipo de página es?** / What kind of website is it?
  - Solo equipo · una opción
  - Aparece si `web` es Sí
  - Opciones: De una sola página (Single page) · Sitio con varias páginas (Multi-page site) · Tienda en línea (Online store) · No sé (Not sure)
- `sub` **¿Cada producto o servicio tiene su propia página?** / Does each product or service have its own page?
  - Solo equipo · una opción
  - Aparece si `web` es Sí y `wtype` es Sitio con varias páginas / Tienda en línea / No sé
  - Opciones: Sí (Yes) · Algunos (Some) · No

**Pantalla 4.3**

- `upd` **¿Cuándo la actualizaron por última vez?** / When was it last updated?
  - Solo equipo · una opción
  - Aparece si `web` es Sí
  - Opciones: Este mes (This month) · Este año (This year) · Hace más de un año (Over a year ago) · No sé (Not sure)
- `wleads` **¿La página les trae clientes?** / Does the website bring you customers?
  - Pública · una opción
  - Aparece si `web` es Sí
  - Opciones: Sí, seguido (Yes, often) · De vez en cuando (Sometimes) · No · No lo medimos (We don't track it)

**Pantalla 4.4**

- `wl` **¿En qué idiomas está?** / Which languages is it in?
  - Solo equipo · varias opciones
  - Aparece si `web` es Sí
  - Opciones: Inglés (English) · Español (Spanish) · Otro (Other)
- `acc` **¿A qué tienen acceso?** / What do you have access to?
  - Solo equipo · varias opciones
  - Ayuda: Solo para saber. No necesitamos contraseñas.
  - Aparece si `web` es Sí
  - Opciones: Dominio (Domain) · Hosting · Google Analytics · No sé quién lo tiene (Not sure who has it)

**Pantalla 4.5**

- `menu` **¿Su menú está en línea y actualizado?** / Is your menu online and up to date?
  - Pública · una opción
  - Aparece si `ind` es Restaurante, café o bar / Food truck o catering / Dispensario
  - Opciones: Sí (Yes) · Está desactualizado (It's outdated) · No
- `orders` **¿Cómo reciben pedidos en línea?** / How do you take online orders?
  - Solo equipo · varias opciones
  - Aparece si `ind` es Restaurante, café o bar / Food truck o catering / Dispensario
  - Opciones: En nuestra página (On our website) · Por apps (Through apps) · Por mensaje (By message) · No recibimos (We don't)

**Pantalla 4.6**

- `book` **¿Se puede reservar o agendar en línea?** / Can people book online?
  - Pública · una opción
  - Aparece si `ind` es Restaurante, café o bar / Salud, dental o clínica / Belleza, barbería o spa / Gimnasio o deporte / Hotel, turismo o renta vacacional / Autos, taller o refacciones
  - Opciones: Sí (Yes) · No

**Pantalla 4.7**

- `ecom` **¿Dónde venden en línea?** / Where do you sell online?
  - Pública · varias opciones
  - Aparece si `ind` es Computadoras, celulares o electrónica / Tienda o comercio
  - Opciones: Tienda propia (Our own store) · Amazon, eBay u otros (Amazon, eBay or similar) · Redes sociales (Social media) · Solo en la tienda física (Only in our physical store)
- `ship` **¿Hacen envíos?** / Do you ship?
  - Solo equipo · una opción
  - Aparece si `ind` es Computadoras, celulares o electrónica / Tienda o comercio / Industria, mayoreo o distribución
  - Opciones: Solo local (Local only) · A todo el país (Nationwide) · No

**Pantalla 4.8**

- `inv` **¿Sus propiedades aparecen en su propia página?** / Are your listings on your own website?
  - Pública · una opción
  - Aparece si `ind` es Bienes raíces
  - Opciones: Sí, actualizadas (Yes, up to date) · Algunas (Some) · No

**Pantalla 4.9**

- `quote` **¿Cómo les piden una cotización?** / How do people request a quote?
  - Pública · varias opciones
  - Aparece si `ind` es Construcción, remodelación u oficios / Industria, mayoreo o distribución / Servicios profesionales / Eventos o bodas
  - Opciones: Formulario (Web form) · Llamada (Phone call) · Mensaje (Message) · Solo por recomendación (Referrals only)

**Pantalla 4.10**

- `port` **¿Tienen fotos o video de sus trabajos?** / Do you have photos or video of your work?
  - Solo equipo · una opción
  - Aparece si `ind` es Construcción, remodelación u oficios / Eventos o bodas / Belleza, barbería o spa / Bienes raíces
  - Opciones: Sí, organizadas (Yes, organized) · Sí, pero sueltas (Yes, but scattered) · No

**Pantalla 4.11**

- `b2b` **¿A quién le venden?** / Who do you sell to?
  - Solo equipo · varias opciones
  - Aparece si `ind` es Industria, mayoreo o distribución / Servicios profesionales
  - Opciones: Empresas (Businesses) · Distribuidores (Distributors) · Cliente final (End customers) · Gobierno (Government)


### Atención / Service

**Pantalla 5.1**

- `ch` **¿Por dónde los contactan sus clientes?** / How do customers contact you?
  - Pública · varias opciones
  - Opciones: Teléfono (Phone) · WhatsApp · SMS (Text message) · Correo (Email) · Telegram · Mensajes en redes (Social media DMs) · Chat en la web (Website chat)

**Pantalla 5.2**

- `bot` **¿Su WhatsApp responde solo?** / Does your WhatsApp reply automatically?
  - Pública · una opción
  - Aparece si `ch` es WhatsApp
  - Opciones: No, contesta una persona (No, a person replies) · Sí, con menú de opciones (Yes, with a menu of options) · Sí, con inteligencia artificial (Yes, with AI)

**Pantalla 5.3**

- `reply` **¿Cuánto tardan en contestar un mensaje?** / How long do you take to answer a message?
  - Pública · una opción
  - Opciones: Minutos (Minutes) · Un par de horas (A couple of hours) · El mismo día (Same day) · Un día o más (A day or more)

**Pantalla 5.4**

- `same` **¿Teléfono, dirección y horario son iguales en todas sus redes y fichas?** / Are your phone, address and hours the same on every profile?
  - Solo equipo · una opción
  - Opciones: Sí (Yes) · No · No sé (Not sure)

**Pantalla 5.5**

- `fol` **¿Quién da seguimiento a los interesados?** / Who follows up with leads?
  - Solo equipo · una opción
  - Opciones: Una persona de ventas (A salesperson) · El dueño (The owner) · Quien esté disponible (Whoever is available) · Nadie en especial (Nobody in particular)
- `crm` **¿Dónde guardan los datos de sus clientes?** / Where do you keep customer data?
  - Solo equipo · una opción
  - Opciones: En un CRM (In a CRM) · En Excel o libreta (In a spreadsheet or notebook) · En el celular (On a phone) · No los guardamos (We don't keep it)


### Metas / Goals

**Pantalla 6.1**

- `ads` **¿Hacen publicidad?** / Do you advertise?
  - Pública · una opción
  - Opciones: Sí, ahora (Yes, now) · Antes sí, ya no (We used to) · Nunca (Never)
- `adsw` **¿Dónde?** / Where?
  - Solo equipo · varias opciones
  - Aparece si `ads` es Sí, ahora / Antes sí, ya no
  - Opciones: Facebook e Instagram (Facebook and Instagram) · Google · TikTok · YouTube · LinkedIn · ChatGPT u otra IA (ChatGPT or other AI) · Impresos, radio o espectaculares (Print, radio or billboards) · Otro (Other)
- `adsr` **¿Qué resultado les dio?** / How did it work?
  - Solo equipo · una opción
  - Aparece si `ads` es Sí, ahora / Antes sí, ya no
  - Opciones: Bueno (Well) · Regular (So-so) · Malo (Poorly) · No lo medimos (We didn't track it)

**Pantalla 6.2**

- `agency` **¿Han trabajado con una agencia?** / Have you worked with an agency?
  - Solo equipo · una opción
  - Opciones: Sí, actualmente (Yes, currently) · Sí, antes (Yes, before) · No
- `agw` **¿Qué les gustó y qué no de la agencia?** / What did you like and dislike about the agency?
  - Solo equipo · texto corto
  - Aparece si `agency` es Sí, actualmente / Sí, antes

**Pantalla 6.3**

- `goal` **¿Qué quieren lograr en los próximos 6 meses?** / What do you want to achieve in the next 6 months?
  - Pública · varias opciones
  - Opciones: Más clientes (More customers) · Vender más caro o mejor (Higher-value sales) · Abrir otra sucursal (Open another location) · Que la marca se conozca (Build brand awareness) · Llenar días u horas flojas (Fill slow days or hours) · Que los clientes regresen (Get customers to come back) · Ahorrar tiempo y automatizar (Save time and automate)

**Pantalla 6.4**

- `capto` **¿A qué capacidad quieren llegar?** / What capacity do you want to reach?
  - Solo equipo · barra de 0 a 100%

**Pantalla 6.5**

- `pace` **¿A qué ritmo quieren crecer?** / How fast do you want to grow?
  - Pública · una opción
  - Opciones: Empezar poco a poco (Start small) · A paso constante (Steady pace) · Lo más rápido posible (As fast as possible)

**Pantalla 6.6**

- `start` **¿Cuándo quieren empezar?** / When do you want to start?
  - Pública · una opción
  - Opciones: Este mes (This month) · En 1 a 3 meses (In 1 to 3 months) · Solo estoy explorando (Just exploring)

**Pantalla 6.7**

- `comp` **¿Quiénes son sus 3 competidores principales?** / Who are your top 3 competitors?
  - Solo equipo · texto corto

**Pantalla 6.8**

- `extra` **¿Algo más que debamos saber?** / Anything else we should know?
  - Pública · texto largo


### Tus datos / Your details

**Pantalla 7.1**

- `decide` **¿Quién toma las decisiones de marketing?** / Who makes the marketing decisions?
  - Pública · una opción
  - Opciones: Yo (I do) · Yo junto con alguien más (Me and someone else) · Otra persona (Someone else)

**Pantalla 7.2**: ¿A quién le mandamos el diagnóstico? / Who should we send the review to?

- `who` **Tu nombre** / Your name
  - Pública · texto corto · obligatoria
- `role` **Tu puesto** / Your role
  - Solo equipo · texto corto
- `reach` **Tu teléfono o correo** / Your phone or email
  - Pública · texto corto · obligatoria
  - Ayuda: Para mandarte tu diagnóstico.

## Giros

El giro decide qué plataformas se muestran, qué redes van primero y cómo se pregunta el volumen. Apple Maps y Bing Places salen en todos.

| id | Giro | Plataformas | Redes que van primero | Volumen |
| --- | --- | --- | --- | --- |
| `food` | Restaurante, café o bar / Restaurant, café or bar | Yelp, Tripadvisor, OpenTable, DoorDash, Uber Eats, Grubhub | Instagram, TikTok, Facebook | comensales por semana: Menos de 50, 50 a 200, 200 a 1,000, Más de 1,000 |
| `truck` | Food truck o catering / Food truck or catering | Yelp, Roaming Hunger, DoorDash, Uber Eats, ezCater | Instagram, TikTok, Facebook | clientes por semana: Menos de 50, 50 a 200, 200 a 1,000, Más de 1,000 |
| `dispensary` | Dispensario / Dispensary | Weedmaps, Leafly, Yelp | Instagram, X, Facebook | clientes por semana: Menos de 50, 50 a 200, 200 a 1,000, Más de 1,000 |
| `health` | Salud, dental o clínica / Health, dental or clinic | Healthgrades, Zocdoc, WebMD, RealSelf, Yelp | Instagram, Facebook, YouTube | pacientes por semana: Menos de 50, 50 a 200, 200 a 1,000, Más de 1,000 |
| `beauty` | Belleza, barbería o spa / Beauty, barbershop or spa | Booksy, Fresha, Vagaro, StyleSeat, Yelp | Instagram, TikTok, Facebook | clientes por semana: Menos de 50, 50 a 200, 200 a 1,000, Más de 1,000 |
| `fitness` | Gimnasio o deporte / Gym or fitness | ClassPass, Mindbody, Yelp | Instagram, TikTok, YouTube | asistentes por semana: Menos de 50, 50 a 200, 200 a 1,000, Más de 1,000 |
| `contractor` | Construcción, remodelación u oficios / Construction, remodeling or trades | Angi, Houzz, Thumbtack, BBB, Yelp | Facebook, Instagram, Nextdoor | proyectos por mes: 1 a 2, 3 a 10, 11 a 30, Más de 30 |
| `realestate` | Bienes raíces / Real estate | Zillow, Realtor.com, Homes.com, Redfin | Instagram, Facebook, YouTube | operaciones por mes: 1 a 2, 3 a 10, 11 a 30, Más de 30 |
| `tech` | Computadoras, celulares o electrónica / Computers, phones or electronics | Google Shopping, Amazon, eBay, Walmart, Back Market, Yelp | Facebook, Instagram, YouTube | clientes por semana: Menos de 50, 50 a 200, 200 a 1,000, Más de 1,000 |
| `retail` | Tienda o comercio / Store or retail | Google Shopping, Amazon, Etsy, eBay, Walmart, Yelp | Instagram, Facebook, TikTok | clientes por semana: Menos de 50, 50 a 200, 200 a 1,000, Más de 1,000 |
| `auto` | Autos, taller o refacciones / Auto, repair or parts | Yelp, CARFAX, RepairPal, CarGurus, Cars.com | Facebook, Instagram, YouTube | vehículos por semana: Menos de 50, 50 a 200, 200 a 1,000, Más de 1,000 |
| `hotel` | Hotel, turismo o renta vacacional / Hotel, travel or vacation rental | Tripadvisor, Booking.com, Expedia, Airbnb, Vrbo | Instagram, Facebook, TikTok | reservaciones por semana: Menos de 50, 50 a 200, 200 a 1,000, Más de 1,000 |
| `events` | Eventos o bodas / Events or weddings | The Knot, WeddingWire, Eventbrite, Thumbtack, Yelp | Instagram, Pinterest, TikTok | eventos por mes: 1 a 2, 3 a 10, 11 a 30, Más de 30 |
| `pro` | Servicios profesionales / Professional services | BBB, Clutch, Avvo, Yelp | LinkedIn, Facebook, Instagram | clientes nuevos por mes: 1 a 2, 3 a 10, 11 a 30, Más de 30 |
| `industry` | Industria, mayoreo o distribución / Industry, wholesale or distribution | Thomasnet, Alibaba, BBB | LinkedIn, YouTube, Facebook | pedidos por mes: 1 a 2, 3 a 10, 11 a 30, Más de 30 |
| `edu` | Educación o cursos / Education or courses | Yelp, Niche, Eventbrite | Instagram, Facebook, YouTube | alumnos por semana: Menos de 50, 50 a 200, 200 a 1,000, Más de 1,000 |
| `other` | Otro / Other | Yelp, BBB, Tripadvisor | orden normal | clientes por semana: Menos de 50, 50 a 200, 200 a 1,000, Más de 1,000 |

## Cuántas pantallas ve cada quien

| Ejemplo | Pública | Equipo |
| --- | --- | --- |
| Restaurante, una ubicación, con página | 27 | 36 |
| Tienda de laptops, varias sucursales, con página | 26 | 35 |
| Constructora, sin página ni WhatsApp | 24 | 32 |
| Inmobiliaria, varias oficinas, con página | 25 | 35 |
