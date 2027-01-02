# Encuesta de diagnóstico digital: flujo de preguntas

Encuesta para dueños de negocio en Estados Unidos y México. Con las respuestas, Aphelion prepara un diagnóstico de su presencia digital.

- Español: `aphelion.mx/encuesta`
- Inglés: `aphelion.mx/survey`

Se usa de dos formas: el cliente la contesta solo desde un link, casi siempre en el celular, o una persona de ventas la llena con él en un iPad.

## Dónde está cada cosa

| Archivo | Qué tiene |
| --- | --- |
| `src/lib/survey-data.ts` | **Las preguntas, su orden y sus condiciones** |
| `src/lib/survey-industries.ts` | **Lo que cambia en cada giro:** metas, capacidad, fuentes de clientes, plataformas y el buscador |
| `src/lib/survey-findings.ts` | Los tres puntos que ve el cliente al terminar |
| `src/components/survey/Survey.tsx` | La interfaz: una pregunta por pantalla, borrador, envío y resultado |
| `src/components/survey/survey.css` | Estilos, todos dentro de `.svy` |
| `src/components/survey/dot-field.ts` | La malla de puntos del fondo |
| `src/routes/encuesta.tsx` | La ruta y sus metadatos |
| `src/lib/lang-url.ts` | El par `/encuesta` y `/survey` |
| `src/lib/survey-data.test.ts` | Pruebas del flujo |

Después de cambiar preguntas: `bun scripts/survey-flow.mjs` actualiza esta guía y `bun test src/lib/survey-data.test.ts` revisa que nada se rompa.

## Cómo se comporta

- Una pregunta por pantalla. Si es de una sola opción, avanza sola con un toque. Con teclado no avanza sola.
- Casi todo se puede saltar. Solo son obligatorios el nombre de la empresa, el giro, el nombre de la persona y un teléfono o correo.
- El giro se busca escribiendo ("taquería", "nail salon"). Si no está en la lista, se usa lo que la persona escribió.
- Las preguntas **y sus opciones** cambian según el giro y las respuestas anteriores.
- El borrador se guarda en el navegador hasta que se envía.
- Al terminar se muestra un primer vistazo: la meta que eligió y tres puntos sacados de sus respuestas.
- Al enviar usa `submitLead`, igual que el formulario de contacto: guarda el prospecto y avisa al equipo. Si falla, las respuestas no se pierden y se pueden mandar por WhatsApp.

## Qué no cambiar

1. **Nadie debe leer una opción que no aplica a su negocio.** Un café no "convierte consultas en ventas" ni toma reservaciones. Si una opción solo sirve para algunos giros, va en `survey-industries.ts`, no en una lista general.
2. **No preguntar dinero.** Ni ventas ni presupuesto. Se pregunta qué tan llenos están, o cómo va un mes normal contra su mejor mes.
3. **El resultado solo dice lo que la persona contestó.** Sin precio, sin nivel y sin suponer lo que se saltó.
4. **No renombrar ni reutilizar los `id`** de preguntas u opciones. Otro sistema lee esas respuestas. Agregar nuevos sí se puede.
5. Todo texto va en español y en inglés, `[español, inglés]`, y debe sonar natural en los dos.
6. La versión pública no pasa de 22 pantallas en ningún giro. Si entra una pregunta, sale otra.
7. Nunca pedir contraseñas ni accesos.

<!-- GENERADO: no editar a mano desde aquí -->

## Recorrido completo

**Pública** = sale en `/encuesta` y `/survey`. **Solo equipo** = solo en la versión larga que se llena en persona. Donde dice *según el giro*, se muestra el texto del giro Otro y los demás están en la sección Giros.

### Tu negocio / Your business

**Pantalla 1.1**

- `name` **¿Cómo se llama tu empresa?** / What's your business called?
  - Pública · texto corto · obligatoria

**Pantalla 1.2**

- `ind` **¿Qué tipo de negocio es?** / What kind of business is it?
  - Pública · una opción · obligatoria
  - Ayuda: Las preguntas que siguen dependen de esto.
- `indx` **¿Cuál es tu giro?** / What is your industry?
  - Pública · texto corto
  - Aparece si `ind` es Otro

**Pantalla 1.3**

- `goal` **¿Qué les gustaría lograr primero?** / What would you like to achieve first?
  - Pública · varias opciones · máximo 2 · según el giro
  - Ayuda: Elige hasta dos.

**Pantalla 1.4**

- `push` **¿Qué les conviene vender más?** / What do you want to sell more of?
  - Pública · texto corto · según el giro


### Hoy / Today

**Pantalla 2.1**

- `multi` **¿Tienen más de una ubicación?** / Do you have more than one location?
  - Pública · una opción · según el giro

**Pantalla 2.2**

- `cap` **¿A qué porcentaje de su capacidad están vendiendo hoy?** / At what percentage of capacity are you selling today?
  - Pública · barra de 0 a 100% · según el giro
  - Ayuda: 100% es que ya no podrían atender a nadie más.
  - No aparece si `multi` es Sí

**Pantalla 2.3**

- `br` **¿A qué capacidad está vendiendo cada ubicación?** / At what capacity is each location selling?
  - Pública · lista de ubicaciones, cada una con su barra de 0 a 100% · según el giro
  - Ayuda: 100% es que ya no podrían atender a nadie más.
  - Aparece si `multi` es Sí

**Pantalla 2.4**

- `origin` **¿Cómo los encuentra la mayoría de sus clientes?** / How do most of your customers find you?
  - Pública · varias opciones · máximo 3 · según el giro
  - Ayuda: Elige hasta tres.

**Pantalla 2.5**

- `trend` **¿Cómo va el negocio comparado con el año pasado?** / How is business doing compared with last year?
  - Pública · una opción
  - Opciones: Mejor (Better) · Igual (About the same) · Más bajo (Slower)

**Pantalla 2.6**

- `limit` **¿Qué les impide vender más hoy?** / What keeps you from selling more today?
  - Solo equipo · varias opciones
  - Opciones: Faltan clientes (Not enough customers) · Falta personal (Not enough staff) · Falta espacio (Not enough space) · Hay días u horas flojas (Slow days or hours) · Se pierden interesados sin seguimiento (Leads lost without follow-up) · Compiten por precio (Competing on price)

**Pantalla 2.7**

- `vol` **¿Cuántos clientes atienden en una semana normal?** / How many customers in a normal week?
  - Solo equipo · una opción · según el giro

**Pantalla 2.8**

- `freq` **¿Cada cuánto regresa un cliente?** / How often does a customer come back?
  - Solo equipo · una opción
  - No aparece si `ind` es Construcción o remodelación / Bienes raíces / Venta de autos / Eventos o bodas
  - Opciones: Cada semana (Every week) · Cada mes (Every month) · Unas veces al año (A few times a year) · Casi siempre es una sola vez (Usually just once)

**Pantalla 2.9**

- `why` **¿Por qué los eligen a ustedes y no a otro?** / Why do people choose you over others?
  - Solo equipo · texto corto


### En línea / Online

**Pantalla 3.1**

- `social` **¿Qué redes sociales tienen activas?** / Which social networks are you active on?
  - Pública · varias opciones
  - Opciones: Instagram · Facebook · TikTok · YouTube · LinkedIn · Pinterest · X · Threads · Snapchat · Reddit · Nextdoor

**Pantalla 3.2**: ¿Dónde los pueden encontrar? / Where can people find you?

- `gbp` **¿Tienen ficha de Google Business?** / Do you have a Google Business Profile?
  - Pública · una opción
  - Ayuda: Es la que aparece en Google Maps.
  - Opciones: Sí (Yes) · No · No sé (Not sure)
- `gr` **Calificación y reseñas en Google** / Google rating and reviews
  - Solo equipo · calificación y número de reseñas
  - Aparece si `gbp` es Sí
- `list` **¿En cuáles de estas plataformas aparecen?** / Which of these platforms are you on?
  - Pública · varias opciones · según el giro
  - Ayuda: Son las que más se usan en su giro.
- `listx` **¿Alguna otra plataforma o directorio?** / Any other platform or directory?
  - Solo equipo · texto corto

**Pantalla 3.3**

- `ai` **Si alguien le pide una recomendación a ChatGPT, ¿aparecen ustedes?** / If someone asks ChatGPT for a recommendation, do you show up?
  - Solo equipo · una opción
  - Opciones: Sí (Yes) · No · Nunca lo he revisado (I've never checked)

**Pantalla 3.4**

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

**Pantalla 3.5**

- `wtype` **¿Qué tipo de página es?** / What kind of website is it?
  - Solo equipo · una opción
  - Aparece si `web` es Sí
  - Opciones: De una sola página (Single page) · Sitio con varias páginas (Multi-page site) · Tienda en línea (Online store) · No sé (Not sure)
- `sub` **¿Cada producto o servicio tiene su propia página?** / Does each product or service have its own page?
  - Solo equipo · una opción
  - Aparece si `web` es Sí y `wtype` es Sitio con varias páginas / Tienda en línea / No sé
  - Opciones: Sí (Yes) · Algunos (Some) · No

**Pantalla 3.6**

- `upd` **¿Cuándo la actualizaron por última vez?** / When was it last updated?
  - Solo equipo · una opción
  - Aparece si `web` es Sí
  - Opciones: Este mes (This month) · Este año (This year) · Hace más de un año (Over a year ago) · No sé (Not sure)
- `wleads` **¿La página les trae clientes?** / Does the website bring you customers?
  - Solo equipo · una opción
  - Aparece si `web` es Sí
  - Opciones: Sí, seguido (Yes, often) · De vez en cuando (Sometimes) · No · No lo medimos (We don't track it)

**Pantalla 3.7**

- `wl` **¿En qué idiomas está?** / Which languages is it in?
  - Solo equipo · varias opciones
  - Aparece si `web` es Sí
  - Opciones: Inglés (English) · Español (Spanish) · Otro (Other)
- `acc` **¿A qué tienen acceso?** / What do you have access to?
  - Solo equipo · varias opciones
  - Ayuda: Solo para saber. No necesitamos contraseñas.
  - Aparece si `web` es Sí
  - Opciones: Dominio (Domain) · Hosting · Google Analytics · No sé quién lo tiene (Not sure who has it)

**Pantalla 3.8**

- `menu` **¿Su menú está en línea y actualizado?** / Is your menu online and up to date?
  - Pública · una opción
  - Aparece si `ind` es Restaurante / Café, panadería o postres / Bar o cervecería / Food truck o catering / Dispensario
  - Opciones: Sí (Yes) · Está desactualizado (It's outdated) · No
- `orders` **¿Cómo reciben pedidos en línea?** / How do you take online orders?
  - Solo equipo · varias opciones
  - Aparece si `ind` es Restaurante / Café, panadería o postres / Food truck o catering / Dispensario / Abarrotes, supermercado o licorería
  - Opciones: En nuestra página (On our website) · Por apps (Through apps) · Por mensaje (By message) · No recibimos (We don't)

**Pantalla 3.9**

- `book` **¿Se puede reservar o agendar en línea?** / Can people book online?
  - Pública · una opción
  - Aparece si `ind` es Restaurante / Bar o cervecería / Clínica, consultorio o dentista / Belleza, barbería o spa / Gimnasio o deporte / Hotel o renta vacacional / Tours o agencia de viajes / Taller, llantas o refacciones
  - Opciones: Sí (Yes) · No

**Pantalla 3.10**

- `ecom` **¿Dónde venden en línea?** / Where do you sell online?
  - Pública · varias opciones
  - Aparece si `ind` es Computadoras, celulares o electrónica / Tienda o boutique
  - Opciones: Tienda propia (Our own store) · Amazon, eBay u otros (Amazon, eBay or similar) · Redes sociales (Social media) · Solo en la tienda física (Only in our physical store)
- `ship` **¿Hacen envíos?** / Do you ship?
  - Solo equipo · una opción
  - Aparece si `ind` es Computadoras, celulares o electrónica / Tienda o boutique / Industria, mayoreo o distribución
  - Opciones: Solo local (Local only) · A todo el país (Nationwide) · No

**Pantalla 3.11**

- `inv` **¿Sus propiedades aparecen en su propia página?** / Are your listings on your own website?
  - Pública · una opción
  - Aparece si `ind` es Bienes raíces / Venta de autos y `web` es Sí
  - Opciones: Sí, al día (Yes, up to date) · Algunos (Some) · No

**Pantalla 3.12**

- `quote` **¿Cómo les piden informes o una cotización?** / How do people ask for information or a quote?
  - Pública · varias opciones
  - Aparece si `ind` es Construcción o remodelación / Limpieza, jardinería o mantenimiento / Industria, mayoreo o distribución / Servicios profesionales / Eventos o bodas
  - Opciones: Formulario (Web form) · Llamada (Phone call) · Mensaje (Message) · Solo por recomendación (Referrals only)

**Pantalla 3.13**

- `port` **¿Tienen fotos o video de sus trabajos?** / Do you have photos or video of your work?
  - Solo equipo · una opción
  - Aparece si `ind` es Construcción o remodelación / Eventos o bodas / Limpieza, jardinería o mantenimiento / Belleza, barbería o spa / Bienes raíces
  - Opciones: Sí, organizadas (Yes, organized) · Sí, pero sueltas (Yes, but scattered) · No

**Pantalla 3.14**

- `b2b` **¿A quién le venden?** / Who do you sell to?
  - Solo equipo · varias opciones
  - Aparece si `ind` es Industria, mayoreo o distribución / Servicios profesionales
  - Opciones: Empresas (Businesses) · Distribuidores (Distributors) · Cliente final (End customers) · Gobierno (Government)


### Clientes / Customers

**Pantalla 4.1**

- `ch` **¿Por dónde los contactan sus clientes?** / How do customers contact you?
  - Pública · varias opciones
  - Opciones: Teléfono (Phone) · WhatsApp · SMS (Text message) · Correo (Email) · Telegram · Mensajes en redes (Social media DMs) · Chat en la web (Website chat)

**Pantalla 4.2**

- `bot` **¿Su WhatsApp responde solo?** / Does your WhatsApp reply automatically?
  - Solo equipo · una opción
  - Aparece si `ch` es WhatsApp
  - Opciones: No, contesta una persona (No, a person replies) · Sí, con menú de opciones (Yes, with a menu of options) · Sí, con inteligencia artificial (Yes, with AI)

**Pantalla 4.3**

- `reply` **Cuando alguien les escribe, ¿cuánto tardan en contestar?** / When someone messages you, how long do you take to reply?
  - Pública · una opción
  - Opciones: Minutos (Minutes) · Un par de horas (A couple of hours) · El mismo día (Same day) · Un día o más (A day or more) · Casi nadie nos escribe (We rarely get messages)

**Pantalla 4.4**

- `clang` **¿En qué idioma atienden a sus clientes?** / What language do you serve customers in?
  - Pública · una opción
  - Opciones: Inglés (English) · Español (Spanish) · En los dos (Both) · También en otros (Others too)

**Pantalla 4.5**

- `same` **¿Teléfono, dirección y horario son iguales en todas sus redes y fichas?** / Are your phone, address and hours the same on every profile?
  - Solo equipo · una opción
  - Opciones: Sí (Yes) · No · No sé (Not sure)

**Pantalla 4.6**

- `fol` **¿Quién da seguimiento a los interesados?** / Who follows up with leads?
  - Solo equipo · una opción
  - Opciones: Una persona de ventas (A salesperson) · El dueño (The owner) · Quien esté disponible (Whoever is available) · Nadie en especial (Nobody in particular)
- `crm` **¿Dónde guardan los datos de sus clientes?** / Where do you keep customer data?
  - Solo equipo · una opción
  - Opciones: En un CRM (In a CRM) · En Excel o libreta (In a spreadsheet or notebook) · En el celular (On a phone) · No los guardamos (We don't keep it)


### Lo que sigue / What's next

**Pantalla 5.1**: ¿Cómo hacen hoy su marketing? / How do you do your marketing today?

- `mkt` **¿Quién se encarga del marketing?** / Who handles your marketing?
  - Pública · una opción
  - Opciones: El dueño (The owner) · Alguien del equipo (Someone on the team) · Agencia o freelancer (Agency or freelancer) · Nadie por ahora (Nobody for now)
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

**Pantalla 5.2**

- `agency` **¿Han trabajado con una agencia?** / Have you worked with an agency?
  - Solo equipo · una opción
  - No aparece si `mkt` es Agencia o freelancer
  - Opciones: Sí, actualmente (Yes, currently) · Sí, antes (Yes, before) · No
- `agw` **¿Qué les gustó y qué no de la agencia?** / What did you like and dislike about the agency?
  - Solo equipo · texto corto
  - Aparece si `agency` es Sí, actualmente / Sí, antes

**Pantalla 5.3**

- `capto` **¿Qué tan llenos quieren estar en 6 meses?** / How full do you want to be in 6 months?
  - Solo equipo · barra de 0 a 100%
  - No aparece si `ind` es Abarrotes, supermercado o licorería / Bienes raíces / Computadoras, celulares o electrónica / Tienda o boutique / Venta de autos

**Pantalla 5.4**

- `comp` **¿Quiénes son sus 3 competidores principales?** / Who are your top 3 competitors?
  - Solo equipo · texto corto

**Pantalla 5.5**: Cuéntanos de tu equipo / Tell us about your team

- `team` **¿Cuántas personas trabajan en la empresa?** / How many people work in the business?
  - Pública · una opción
  - Opciones: 1 a 4 (1 to 4) · 5 a 14 (5 to 14) · 15 a 49 (15 to 49) · 50 o más (50 or more)
- `years` **¿Cuánto tiempo llevan operando?** / How long have you been operating?
  - Pública · una opción
  - Opciones: Menos de 1 año (Under 1 year) · 1 a 2 años (1 to 2 years) · 3 a 5 años (3 to 5 years) · 6 a 10 años (6 to 10 years) · Más de 10 años (Over 10 years)

**Pantalla 5.6**

- `area` **¿En qué ciudad y zona atienden?** / Which city and area do you serve?
  - Solo equipo · texto corto

**Pantalla 5.7**: Hablemos de tiempos / Let's talk timing

- `start` **¿Cuándo quieren empezar?** / When do you want to start?
  - Pública · una opción
  - Opciones: Este mes (This month) · En 1 a 3 meses (In 1 to 3 months) · Solo estoy viendo (Just looking)
- `pace` **¿A qué ritmo?** / At what pace?
  - Pública · una opción
  - Opciones: Empezar poco a poco (Start small) · A paso constante (Steady pace) · Lo más rápido posible (As fast as possible)

**Pantalla 5.8**

- `extra` **¿Algo más que debamos saber?** / Anything else we should know?
  - Solo equipo · texto largo

**Pantalla 5.9**

- `decide` **¿Quién toma las decisiones de marketing?** / Who makes the marketing decisions?
  - Pública · una opción
  - Opciones: Yo (I do) · Yo junto con alguien más (Me and someone else) · Otra persona (Someone else)

**Pantalla 5.10**: ¿A quién le mandamos el resultado? / Who should we send the results to?

- `who` **Tu nombre** / Your name
  - Pública · texto corto · obligatoria
- `role` **Tu puesto** / Your role
  - Solo equipo · texto corto
- `reach` **Tu teléfono o correo** / Your phone or email
  - Pública · texto corto · obligatoria
  - Ayuda: Para mandarte tu diagnóstico.
- `via` **¿Cómo prefieres que te busquemos?** / How should we contact you?
  - Pública · una opción
  - Opciones: WhatsApp · Llamada (Phone call) · Correo (Email)
- `hour` **¿A qué hora te queda mejor?** / What time works best?
  - Pública · una opción
  - Aparece si `via` es WhatsApp / Llamada
  - Opciones: En la mañana (Morning) · En la tarde (Afternoon) · A cualquier hora (Any time)

## Giros

### Restaurante / Restaurant (`food`)

- **Metas:** Llenar los días y horas flojas (Fill slow days and hours) · Más reservaciones (More reservations) · Más pedidos directos, sin comisión de apps (More direct orders, without app fees) · Más eventos y grupos grandes (More events and large parties) · Que los clientes regresen más seguido (Get guests back more often) · Abrir otro restaurante (Open another restaurant)
- **Qué tan llenos están:** En una semana normal, ¿qué tan lleno está el restaurante? 100% es lleno a todas las horas que abren. / In a normal week, how full is the restaurant? 100% means full every hour you're open.
- **Más de una ubicación:** ¿Tienen más de un restaurante? / Do you have more than one restaurant?
- **De dónde llegan sus clientes:** Pasan por el local · Los recomiendan · Google o Google Maps · Redes sociales · Apps de entrega · Anuncios
- **Plataformas:** Yelp, Tripadvisor, OpenTable, DoorDash, Uber Eats, Grubhub
- **Redes que van primero:** Instagram, TikTok, Facebook
- **Ejemplo de qué vender más:** Ej. cenas, eventos, catering
- **Pantallas:** 21 en la pública, 37 con el equipo

### Café, panadería o postres / Café, bakery or desserts (`cafe`)

- **Metas:** Más gente en las horas flojas (More people during slow hours) · Que cada cliente compre algo más (Get each customer to buy a little more) · Que los clientes vengan más seguido (Get customers to come in more often) · Más pedidos para recoger o a domicilio (More pickup and delivery orders) · Vender a oficinas y para eventos (Sell to offices and events) · Abrir otro local (Open another location)
- **Qué tan llenos están:** En un día normal, ¿qué tan lleno está el local? 100% es lleno desde que abren hasta que cierran. / On a normal day, how busy is the shop? 100% means busy from open to close.
- **Más de una ubicación:** ¿Tienen más de un local? / Do you have more than one shop?
- **De dónde llegan sus clientes:** Pasan por el local · Los recomiendan · Google o Google Maps · Redes sociales · Apps de entrega
- **Plataformas:** Yelp, Tripadvisor, DoorDash, Uber Eats, Grubhub
- **Redes que van primero:** Instagram, TikTok, Facebook
- **Ejemplo de qué vender más:** Ej. desayunos, pasteles, café en grano
- **Pantallas:** 20 en la pública, 36 con el equipo

### Bar o cervecería / Bar or brewery (`bar`)

- **Metas:** Llenar las noches entre semana (Fill weeknights) · Llenar noches de música o eventos (Fill music and event nights) · Más fiestas privadas y grupos (More private parties and groups) · Que cada mesa consuma más (Raise the average tab) · Que los clientes regresen más seguido (Get guests back more often) · Abrir otro lugar (Open another place)
- **Qué tan llenos están:** En una semana normal, ¿qué tan lleno está el lugar? 100% es lleno todas las noches que abren. / In a normal week, how full is the place? 100% means full every night you're open.
- **Más de una ubicación:** ¿Tienen más de un lugar? / Do you have more than one place?
- **De dónde llegan sus clientes:** Pasan por el local · Los recomiendan · Google o Google Maps · Redes sociales · Anuncios
- **Plataformas:** Yelp, Tripadvisor, Eventbrite
- **Redes que van primero:** Instagram, TikTok, Facebook
- **Ejemplo de qué vender más:** Ej. noches de música, fiestas privadas
- **Pantallas:** 21 en la pública, 37 con el equipo

### Food truck o catering / Food truck or catering (`truck`)

- **Metas:** Conseguir más eventos y catering (Book more events and catering) · Que la gente sepa dónde estamos (Let people know where we are) · Más pedidos por adelantado (More advance orders) · Vender más en los días flojos (Sell more on slow days) · Que los clientes nos busquen otra vez (Get customers to come find us again) · Abrir otro truck o un local (Open another truck or a storefront)
- **Qué tan llenos están:** En un día normal, ¿cuánto de lo que preparan se vende? 100% es que se acaba todo. / On a normal day, how much of what you prep do you sell? 100% means you sell out.
- **Más de una ubicación:** ¿Tienen más de un food truck o cocina? / Do you have more than one truck or kitchen?
- **De dónde llegan sus clientes:** Nos encuentran en la calle · Ferias y eventos · Redes sociales · Los recomiendan · Google o Google Maps · Apps de entrega
- **Plataformas:** Yelp, Roaming Hunger, DoorDash, Uber Eats, ezCater
- **Redes que van primero:** Instagram, TikTok, Facebook
- **Ejemplo de qué vender más:** Ej. catering, combos, eventos
- **Pantallas:** 20 en la pública, 36 con el equipo

### Abarrotes, supermercado o licorería / Grocery, market or liquor store (`grocery`)

- **Metas:** Que entre más gente a la tienda (Bring more people into the store) · Que cada cliente se lleve más (Get each customer to buy more) · Que compren aquí cada semana (Get them shopping here every week) · Vender a domicilio o para recoger (Sell for delivery or pickup) · Que se enteren de las ofertas (Get the word out about our deals) · Abrir otra tienda (Open another store)
- **Qué tan llenos están:** Comparado con su mejor mes, ¿cómo va un mes normal? 100% es vender igual que en su mejor mes. / Compared with your best month, how is a normal month? 100% means selling as much as in your best month.
- **Más de una ubicación:** ¿Tienen más de una tienda? / Do you have more than one store?
- **De dónde llegan sus clientes:** Pasan por el local · Los recomiendan · Google o Google Maps · Redes sociales · Apps de entrega · Anuncios
- **Plataformas:** Yelp, Instacart, DoorDash, Uber Eats
- **Redes que van primero:** Facebook, Instagram, TikTok
- **Ejemplo de qué vender más:** Ej. carnes, comida preparada, ofertas
- **Pantallas:** 19 en la pública, 35 con el equipo

### Dispensario / Dispensary (`dispensary`)

- **Metas:** Más visitas a la tienda (More store visits) · Más pedidos en línea para recoger (More online orders for pickup) · Que los clientes regresen (Get customers to come back) · Que cada visita compre más (Raise the average purchase) · Distinguirnos de otros dispensarios (Stand out from other dispensaries) · Abrir otra tienda (Open another store)
- **Qué tan llenos están:** En un día normal, ¿qué tan ocupada está la tienda? 100% es que ya no podrían atender a nadie más. / On a normal day, how busy is the store? 100% means you couldn't serve anyone else.
- **Más de una ubicación:** ¿Tienen más de una tienda? / Do you have more than one store?
- **De dónde llegan sus clientes:** Pasan por el local · Los recomiendan · Google o Google Maps · Weedmaps o Leafly · Ya nos conocían · Redes sociales
- **Plataformas:** Weedmaps, Leafly, Yelp
- **Redes que van primero:** Instagram, X, Facebook
- **Ejemplo de qué vender más:** Ej. una categoría o marca
- **Pantallas:** 20 en la pública, 36 con el equipo

### Clínica, consultorio o dentista / Clinic, doctor's office or dentist (`health`)

- **Metas:** Más pacientes nuevos (More new patients) · Llenar los huecos de la agenda (Fill gaps in the schedule) · Más pacientes para un tratamiento (More patients for a specific treatment) · Que menos pacientes falten a su cita (Fewer missed appointments) · Que los pacientes regresen (Get patients to come back) · Abrir otro consultorio (Open another office)
- **Qué tan llenos están:** En una semana normal, ¿qué tan llena está la agenda? 100% es que ya no cabe ni una cita más. / In a normal week, how full is your schedule? 100% means there's no room for another appointment.
- **Más de una ubicación:** ¿Tienen más de un consultorio? / Do you have more than one office?
- **De dónde llegan sus clientes:** Los recomiendan · Google o Google Maps · Seguros o directorios médicos · Redes sociales · Pasan por el local · Anuncios
- **Plataformas:** Healthgrades, Zocdoc, WebMD, RealSelf, Yelp
- **Redes que van primero:** Instagram, Facebook, YouTube
- **Ejemplo de qué vender más:** Ej. implantes, limpiezas, consultas
- **Pantallas:** 20 en la pública, 36 con el equipo

### Belleza, barbería o spa / Beauty, barbershop or spa (`beauty`)

- **Metas:** Llenar los huecos de la agenda (Fill gaps in the schedule) · Más clientes nuevos (More new clients) · Que agenden su siguiente cita (Get clients to rebook) · Vender servicios de mayor precio (Sell higher-priced services) · Que menos clientes falten a su cita (Fewer missed appointments) · Abrir otra ubicación (Open another location)
- **Qué tan llenos están:** En una semana normal, ¿qué tan llena está la agenda? 100% es que ya no cabe ni una cita más. / In a normal week, how full is your schedule? 100% means there's no room for another appointment.
- **Más de una ubicación:** ¿Tienen más de una ubicación? / Do you have more than one location?
- **De dónde llegan sus clientes:** Los recomiendan · Redes sociales · Google o Google Maps · Booksy, Fresha u otra app · Pasan por el local · Anuncios
- **Plataformas:** Booksy, Fresha, Vagaro, StyleSeat, Yelp
- **Redes que van primero:** Instagram, TikTok, Facebook
- **Ejemplo de qué vender más:** Ej. color, cortes, faciales
- **Pantallas:** 20 en la pública, 37 con el equipo

### Gimnasio o deporte / Gym or fitness (`fitness`)

- **Metas:** Más inscripciones (More sign-ups) · Que menos gente cancele (Fewer cancellations) · Llenar las clases con lugares libres (Fill classes with open spots) · Vender entrenamiento personal o programas (Sell personal training or programs) · Abrir otra ubicación (Open another location)
- **Qué tan llenos están:** En una semana normal, ¿qué tan llenos están? 100% es cupo completo en todos los horarios. / In a normal week, how full are you? 100% means every time slot is at capacity.
- **Más de una ubicación:** ¿Tienen más de una ubicación? / Do you have more than one location?
- **De dónde llegan sus clientes:** Los recomiendan · Pasan por el local · Redes sociales · Google o Google Maps · ClassPass u otra app · Anuncios
- **Plataformas:** ClassPass, Mindbody, Yelp
- **Redes que van primero:** Instagram, TikTok, YouTube
- **Ejemplo de qué vender más:** Ej. membresías, clases, entrenamiento personal
- **Pantallas:** 20 en la pública, 36 con el equipo

### Construcción o remodelación / Construction or remodeling (`contractor`)

- **Metas:** Más gente pidiendo cotización (More people asking for quotes) · Proyectos más grandes o mejor pagados (Bigger or better-paying projects) · Cerrar más de lo que cotizamos (Win more of the quotes we send) · Tener trabajo estable todo el año (Steady work all year) · Mostrar mejor nuestros trabajos (Show off our work better) · Cotizar más rápido (Send quotes faster)
- **Qué tan llenos están:** Del trabajo que podrían hacer al mes, ¿cuánto ya tienen? 100% es que tendrían que rechazar trabajo. / Of the work you could take on each month, how much do you have? 100% means you'd have to turn work down.
- **Más de una ubicación:** ¿Tienen más de una oficina o cuadrilla? / Do you have more than one office or crew?
- **De dónde llegan sus clientes:** Los recomiendan · Google o Google Maps · Ya nos conocían · Angi, Thumbtack u otro directorio · Constructoras o arquitectos · Redes sociales
- **Plataformas:** Angi, Houzz, Thumbtack, BBB, Yelp
- **Redes que van primero:** Facebook, Instagram, Nextdoor
- **Ejemplo de qué vender más:** Ej. cocinas, techos, baños
- **Pantallas:** 20 en la pública, 36 con el equipo

### Limpieza, jardinería o mantenimiento / Cleaning, landscaping or maintenance (`home`)

- **Metas:** Más gente pidiendo cotización (More people asking for quotes) · Más clientes fijos cada semana o mes (More weekly or monthly clients) · Conseguir contratos con empresas (Win contracts with businesses) · Llenar los días libres (Fill open days) · Contestar y cotizar más rápido (Reply and quote faster)
- **Qué tan llenos están:** En una semana normal, ¿qué tan llena está la agenda? 100% es que ya no cabe otro servicio. / In a normal week, how full is your schedule? 100% means there's no room for another job.
- **Más de una ubicación:** ¿Tienen más de una oficina o equipo? / Do you have more than one office or crew?
- **De dónde llegan sus clientes:** Los recomiendan · Google o Google Maps · Ya nos conocían · Angi, Thumbtack u otro directorio · Redes sociales · Anuncios
- **Plataformas:** Angi, Thumbtack, Yelp, BBB
- **Redes que van primero:** Facebook, Nextdoor, Instagram
- **Ejemplo de qué vender más:** Ej. limpieza semanal, oficinas, jardines
- **Pantallas:** 20 en la pública, 37 con el equipo

### Bienes raíces / Real estate (`realestate`)

- **Metas:** Conseguir más propiedades para vender o rentar (Get more listings) · Más compradores o inquilinos interesados (More interested buyers or renters) · Dar mejor seguimiento y cerrar más (Follow up better and close more) · Ser más conocidos en nuestra zona (Be better known in our area) · Ahorrar tiempo contestando preguntas (Save time answering questions)
- **Qué tan llenos están:** Comparado con su mejor mes, ¿cómo va un mes normal? 100% es cerrar igual que en su mejor mes. / Compared with your best month, how is a normal month? 100% means closing as much as in your best month.
- **Más de una ubicación:** ¿Tienen más de una oficina? / Do you have more than one office?
- **De dónde llegan sus clientes:** Los recomiendan · Zillow u otro portal · Redes sociales · Google o Google Maps · Letreros en propiedades · Anuncios
- **Plataformas:** Zillow, Realtor.com, Homes.com, Redfin
- **Redes que van primero:** Instagram, Facebook, YouTube
- **Ejemplo de qué vender más:** Ej. casas en venta, rentas, terrenos
- **Pantallas:** 20 en la pública, 35 con el equipo

### Computadoras, celulares o electrónica / Computers, phones or electronics (`tech`)

- **Metas:** Que entre más gente a la tienda (Bring more people into the store) · Vender más en línea (Sell more online) · Más reparaciones y servicio (More repairs and service) · Mover inventario detenido (Move slow inventory) · Vender a empresas y escuelas (Sell to businesses and schools) · Abrir otra tienda (Open another store)
- **Qué tan llenos están:** Comparado con su mejor mes, ¿cómo va un mes normal? 100% es vender igual que en su mejor mes. / Compared with your best month, how is a normal month? 100% means selling as much as in your best month.
- **Más de una ubicación:** ¿Tienen más de una tienda? / Do you have more than one store?
- **De dónde llegan sus clientes:** Pasan por el local · Google o Google Maps · Los recomiendan · Amazon, eBay u otros · Empresas que nos compran · Redes sociales
- **Plataformas:** Google Shopping, Amazon, eBay, Walmart, Back Market, Yelp
- **Redes que van primero:** Facebook, Instagram, YouTube
- **Ejemplo de qué vender más:** Ej. laptops, reparaciones, accesorios
- **Pantallas:** 20 en la pública, 35 con el equipo

### Tienda o boutique / Store or boutique (`retail`)

- **Metas:** Que entre más gente a la tienda (Bring more people into the store) · Vender más en línea (Sell more online) · Que cada cliente se lleve más (Get each customer to buy more) · Mover inventario detenido (Move slow inventory) · Que los clientes regresen (Get customers to come back) · Abrir otra tienda (Open another store)
- **Qué tan llenos están:** Comparado con su mejor mes, ¿cómo va un mes normal? 100% es vender igual que en su mejor mes. / Compared with your best month, how is a normal month? 100% means selling as much as in your best month.
- **Más de una ubicación:** ¿Tienen más de una tienda? / Do you have more than one store?
- **De dónde llegan sus clientes:** Pasan por el local · Redes sociales · Google o Google Maps · Los recomiendan · Amazon, eBay u otros · Anuncios
- **Plataformas:** Google Shopping, Amazon, Etsy, eBay, Walmart, Yelp
- **Redes que van primero:** Instagram, Facebook, TikTok
- **Ejemplo de qué vender más:** Ej. una línea, temporada o marca
- **Pantallas:** 20 en la pública, 35 con el equipo

### Taller, llantas o refacciones / Auto repair, tires or parts (`auto`)

- **Metas:** Llenar los días flojos (Fill slow days) · Más clientes nuevos (More new customers) · Que regresen a su siguiente servicio (Get them back for their next service) · Vender más de un servicio en especial (Sell more of a specific service) · Conseguir flotillas y empresas (Win fleets and businesses) · Abrir otra ubicación (Open another location)
- **Qué tan llenos están:** En una semana normal, ¿qué tan ocupados están? 100% es que ya no cabe otro auto. / In a normal week, how busy are you? 100% means you couldn't fit another car.
- **Más de una ubicación:** ¿Tienen más de una ubicación? / Do you have more than one location?
- **De dónde llegan sus clientes:** Los recomiendan · Google o Google Maps · Pasan por el local · Ya nos conocían · Redes sociales · Anuncios
- **Plataformas:** Yelp, RepairPal, CARFAX
- **Redes que van primero:** Facebook, Instagram, YouTube
- **Ejemplo de qué vender más:** Ej. frenos, llantas, pintura
- **Pantallas:** 20 en la pública, 36 con el equipo

### Venta de autos / Car dealership (`dealer`)

- **Metas:** Más compradores interesados (More interested buyers) · Mover autos que llevan tiempo (Move cars that have been sitting) · Dar mejor seguimiento y cerrar más (Follow up better and close more) · Que regresen o nos recomienden (Get repeat buyers and referrals) · Que confíen más en nosotros (Build more trust) · Abrir otra agencia (Open another lot)
- **Qué tan llenos están:** Comparado con su mejor mes, ¿cómo va un mes normal? 100% es vender igual que en su mejor mes. / Compared with your best month, how is a normal month? 100% means selling as much as in your best month.
- **Más de una ubicación:** ¿Tienen más de una agencia o lote? / Do you have more than one lot?
- **De dónde llegan sus clientes:** Cars.com, CarGurus u otro portal · Los recomiendan · Pasan por el local · Google o Google Maps · Redes sociales · Anuncios
- **Plataformas:** CarGurus, Cars.com, Autotrader, CARFAX
- **Redes que van primero:** Facebook, Instagram, YouTube
- **Ejemplo de qué vender más:** Ej. camionetas, autos usados
- **Pantallas:** 20 en la pública, 34 con el equipo

### Hotel o renta vacacional / Hotel or vacation rental (`hotel`)

- **Metas:** Más reservas directas, sin comisión (More direct bookings, without commissions) · Llenar temporada baja y entre semana (Fill low season and weekdays) · Subir la tarifa por noche (Raise the nightly rate) · Tener mejores reseñas (Get better reviews) · Más grupos y eventos (More groups and events) · Que los huéspedes regresen (Get guests to return)
- **Qué tan llenos están:** En un mes normal, ¿qué ocupación tienen? 100% es lleno todas las noches. / In a normal month, what's your occupancy? 100% means full every night.
- **Más de una ubicación:** ¿Tienen más de una propiedad? / Do you have more than one property?
- **De dónde llegan sus clientes:** Booking, Expedia o Airbnb · Google o Google Maps · Los recomiendan · Ya nos conocían · Redes sociales · Agencias de viajes
- **Plataformas:** Booking.com, Expedia, Airbnb, Vrbo, Tripadvisor
- **Redes que van primero:** Instagram, Facebook, TikTok
- **Ejemplo de qué vender más:** Ej. suites, fines de semana, bodas
- **Pantallas:** 20 en la pública, 36 con el equipo

### Tours o agencia de viajes / Tours or travel agency (`tours`)

- **Metas:** Más reservas directas, sin comisión (More direct bookings, without commissions) · Llenar las salidas con lugares libres (Fill departures with open seats) · Más grupos y salidas privadas (More groups and private trips) · Vender paquetes de mayor valor (Sell higher-value packages) · Tener más y mejores reseñas (Get more and better reviews) · Vender en temporada baja (Sell in low season)
- **Qué tan llenos están:** De los lugares que ofrecen al mes, ¿cuántos venden? 100% es vender todas las salidas. / Of the spots you offer each month, how many do you sell? 100% means every trip sells out.
- **Más de una ubicación:** ¿Operan desde más de un lugar? / Do you operate from more than one place?
- **De dónde llegan sus clientes:** Viator, Tripadvisor u otra app · Hoteles que nos recomiendan · Google o Google Maps · Los recomiendan · Redes sociales · Anuncios
- **Plataformas:** Tripadvisor, Viator, GetYourGuide, Expedia
- **Redes que van primero:** Instagram, Facebook, TikTok
- **Ejemplo de qué vender más:** Ej. tours privados, paquetes, grupos
- **Pantallas:** 20 en la pública, 36 con el equipo

### Eventos o bodas / Events or weddings (`events`)

- **Metas:** Más gente preguntando por su fecha (More people asking about dates) · Llenar fechas y temporadas libres (Fill open dates and seasons) · Eventos más grandes o mejor pagados (Bigger or better-paying events) · Cerrar más de lo que cotizamos (Win more of the quotes we send) · Mostrar mejor nuestro trabajo (Show off our work better)
- **Qué tan llenos están:** De las fechas que podrían atender al mes, ¿cuántas venden? 100% es no tener ni una fecha libre. / Of the dates you could take each month, how many do you book? 100% means no open dates left.
- **Más de una ubicación:** ¿Tienen más de un salón o equipo? / Do you have more than one venue or team?
- **De dónde llegan sus clientes:** Los recomiendan · Salones y organizadores · Redes sociales · Google o Google Maps · The Knot o WeddingWire · Anuncios
- **Plataformas:** The Knot, WeddingWire, Eventbrite, Thumbtack, Yelp
- **Redes que van primero:** Instagram, Pinterest, TikTok
- **Ejemplo de qué vender más:** Ej. bodas, XV años, corporativos
- **Pantallas:** 20 en la pública, 36 con el equipo

### Servicios profesionales / Professional services (`pro`)

- **Metas:** Más personas pidiendo informes (More people reaching out) · Atraer clientes de mayor valor (Attract higher-value clients) · Que nos vean como expertos (Be seen as the experts) · Cerrar más propuestas (Close more proposals) · Más trabajo de los clientes actuales (More work from current clients) · Menos tiempo en tareas repetitivas (Less time on repetitive tasks)
- **Qué tan llenos están:** De los clientes que podrían atender, ¿cuántos tienen? 100% es que no podrían tomar uno más. / Of the clients you could handle, how many do you have? 100% means you couldn't take on one more.
- **Más de una ubicación:** ¿Tienen más de una oficina? / Do you have more than one office?
- **De dónde llegan sus clientes:** Los recomiendan · Google o Google Maps · LinkedIn o contactos · Ya nos conocían · Redes sociales · Anuncios
- **Plataformas:** BBB, Clutch, Avvo, Yelp
- **Redes que van primero:** LinkedIn, Facebook, Instagram
- **Ejemplo de qué vender más:** Ej. impuestos, asesoría, trámites
- **Pantallas:** 20 en la pública, 37 con el equipo

### Industria, mayoreo o distribución / Industry, wholesale or distribution (`industry`)

- **Metas:** Conseguir más compradores o distribuidores (Find more buyers or distributors) · Ganar cuentas más grandes (Win bigger accounts) · Entrar a otra zona o mercado (Enter another area or market) · Recibir pedidos en línea (Take orders online) · Ordenar pedidos y seguimiento (Organize orders and follow-up)
- **Qué tan llenos están:** ¿A qué porcentaje de su capacidad están trabajando? 100% es que no podrían surtir un pedido más. / What percentage of your capacity are you running at? 100% means you couldn't fill one more order.
- **Más de una ubicación:** ¿Tienen más de una planta o bodega? / Do you have more than one plant or warehouse?
- **De dónde llegan sus clientes:** Nuestros vendedores · Los recomiendan · Ya nos conocían · Ferias del sector · Google o Google Maps · Directorios de proveedores
- **Plataformas:** Thomasnet, Alibaba, BBB
- **Redes que van primero:** LinkedIn, YouTube, Facebook
- **Ejemplo de qué vender más:** Ej. su línea con mejor margen
- **Pantallas:** 20 en la pública, 38 con el equipo

### Escuela, guardería o cursos / School, daycare or courses (`edu`)

- **Metas:** Más inscripciones (More enrollments) · Llenar los grupos con lugares libres (Fill groups with open spots) · Que los alumnos sigan al siguiente nivel (Get students to continue to the next level) · Vender cursos en línea (Sell online courses) · Ser más conocidos en la zona (Be better known in the area) · Abrir otro plantel (Open another campus)
- **Qué tan llenos están:** De los lugares que tienen, ¿cuántos están ocupados? 100% es todos los grupos llenos. / Of the spots you have, how many are filled? 100% means every group is full.
- **Más de una ubicación:** ¿Tienen más de un plantel? / Do you have more than one campus?
- **De dónde llegan sus clientes:** Los recomiendan · Google o Google Maps · Redes sociales · Pasan por el local · Convenios con escuelas o empresas · Anuncios
- **Plataformas:** Yelp, Niche, Eventbrite
- **Redes que van primero:** Instagram, Facebook, YouTube
- **Ejemplo de qué vender más:** Ej. inglés, cursos de verano
- **Pantallas:** 19 en la pública, 35 con el equipo

### Otro / Other (`other`)

- **Metas:** Más clientes nuevos (More new customers) · Vender más en los días flojos (Sell more on slow days) · Vender más a cada cliente (Sell more to each customer) · Que los clientes regresen (Get customers to come back) · Ser más conocidos (Be better known) · Ahorrar tiempo (Save time)
- **Qué tan llenos están:** ¿A qué porcentaje de su capacidad están vendiendo hoy? 100% es que ya no podrían atender a nadie más. / At what percentage of capacity are you selling today? 100% means you couldn't serve anyone else.
- **Más de una ubicación:** ¿Tienen más de una ubicación? / Do you have more than one location?
- **De dónde llegan sus clientes:** Los recomiendan · Google o Google Maps · Redes sociales · Pasan por el local · Ya nos conocían · Anuncios
- **Plataformas:** Yelp, BBB
- **Redes que van primero:** orden normal
- **Ejemplo de qué vender más:** Ej. su servicio más rentable
- **Pantallas:** 19 en la pública, 35 con el equipo
