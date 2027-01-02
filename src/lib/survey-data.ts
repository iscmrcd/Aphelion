/**
 * Encuesta para clientes: aphelion.mx/encuesta (español) y aphelion.mx/survey (inglés).
 *
 * Este archivo es la única fuente de las preguntas, su orden y cuándo aparece
 * cada una. La interfaz (src/components/survey/Survey.tsx) solo lo dibuja.
 * Después de cambiarlo, regenera la guía de lectura: node scripts/survey-flow.mjs
 *
 * Reglas para editar:
 * - Todo texto va como [español, inglés].
 * - Los `id` de campos y opciones son un contrato con el panel interno de
 *   Aphelion, que lee las respuestas. Se pueden agregar; no renombrar ni reusar.
 * - `short: true` sale en la versión pública. Sin eso, la pregunta es solo de la
 *   versión larga, que el equipo llena con el cliente.
 * - No se pregunta dinero. Se pregunta a qué capacidad está vendiendo el negocio.
 */

export type Lang = "es" | "en";
export type Txt = readonly [es: string, en: string];
export type Option = readonly [id: string, es: string, en: string];

/** n = nombre o zona, c = capacidad 0-100 (null = sin contestar), m = es la principal. */
export type Location = { n: string; c: number | null; m: boolean };
export type Rating = { r?: string; n?: string };
export type DetailMap = Record<string, Record<string, string>>;
export type AnswerValue = string | number | string[] | Location[] | Rating | DetailMap;
export type Answers = Record<string, AnswerValue | undefined>;

/** Cada clave es un campo; se cumple si su respuesta es (o incluye) alguno de los valores. */
export type Condition = Record<string, readonly string[]>;

export type Detail = {
  k: string;
  short?: boolean;
  numeric?: boolean;
  placeholder?: Txt;
  select?: readonly Option[];
};

/**
 * one = una opción · many = varias · text / area = texto · cap = barra de 0 a 100%
 * br = lista de sucursales con su capacidad · pair = calificación y número de reseñas
 */
export type FieldType = "one" | "many" | "text" | "area" | "cap" | "br" | "pair";

export type Field = {
  id: string;
  type: FieldType;
  short?: boolean;
  required?: boolean;
  question: Txt | ((a: Answers) => Txt);
  hint?: Txt;
  placeholder?: Txt;
  options?: readonly Option[] | ((a: Answers) => readonly Option[]);
  /** Datos extra por cada opción marcada (usuario, calificación…). */
  details?: readonly Detail[];
  when?: Condition;
  unless?: Condition;
};

type Industry = {
  name: Txt;
  /** Redes que se muestran primero. */
  social: readonly string[];
  /** Plataformas y directorios que sí le sirven a este giro. */
  listings: readonly string[];
  /** Qué se cuenta al preguntar volumen: comensales, pacientes, proyectos… */
  unit: Txt;
  /** Pocos clientes de ticket alto: el volumen se pregunta por mes y con rangos chicos. */
  highTicket?: boolean;
};

export const INDUSTRIES: Record<string, Industry> = {
  food: {
    name: ["Restaurante, café o bar", "Restaurant, café or bar"],
    social: ["instagram", "tiktok", "facebook"],
    listings: ["yelp", "tripadvisor", "opentable", "doordash", "ubereats", "grubhub"],
    unit: ["comensales", "guests"],
  },
  truck: {
    name: ["Food truck o catering", "Food truck or catering"],
    social: ["instagram", "tiktok", "facebook"],
    listings: ["yelp", "roaminghunger", "doordash", "ubereats", "ezcater"],
    unit: ["clientes", "customers"],
  },
  dispensary: {
    name: ["Dispensario", "Dispensary"],
    social: ["instagram", "x", "facebook"],
    listings: ["weedmaps", "leafly", "yelp"],
    unit: ["clientes", "customers"],
  },
  health: {
    name: ["Salud, dental o clínica", "Health, dental or clinic"],
    social: ["instagram", "facebook", "youtube"],
    listings: ["healthgrades", "zocdoc", "webmd", "realself", "yelp"],
    unit: ["pacientes", "patients"],
  },
  beauty: {
    name: ["Belleza, barbería o spa", "Beauty, barbershop or spa"],
    social: ["instagram", "tiktok", "facebook"],
    listings: ["booksy", "fresha", "vagaro", "styleseat", "yelp"],
    unit: ["clientes", "clients"],
  },
  fitness: {
    name: ["Gimnasio o deporte", "Gym or fitness"],
    social: ["instagram", "tiktok", "youtube"],
    listings: ["classpass", "mindbody", "yelp"],
    unit: ["asistentes", "visitors"],
  },
  contractor: {
    name: ["Construcción, remodelación u oficios", "Construction, remodeling or trades"],
    social: ["facebook", "instagram", "nextdoor"],
    listings: ["angi", "houzz", "thumbtack", "bbb", "yelp"],
    unit: ["proyectos", "projects"],
    highTicket: true,
  },
  realestate: {
    name: ["Bienes raíces", "Real estate"],
    social: ["instagram", "facebook", "youtube"],
    listings: ["zillow", "realtor", "homes", "redfin"],
    unit: ["operaciones", "deals"],
    highTicket: true,
  },
  tech: {
    name: ["Computadoras, celulares o electrónica", "Computers, phones or electronics"],
    social: ["facebook", "instagram", "youtube"],
    listings: ["merchant", "amazon", "ebay", "walmart", "backmarket", "yelp"],
    unit: ["clientes", "customers"],
  },
  retail: {
    name: ["Tienda o comercio", "Store or retail"],
    social: ["instagram", "facebook", "tiktok"],
    listings: ["merchant", "amazon", "etsy", "ebay", "walmart", "yelp"],
    unit: ["clientes", "customers"],
  },
  auto: {
    name: ["Autos, taller o refacciones", "Auto, repair or parts"],
    social: ["facebook", "instagram", "youtube"],
    listings: ["yelp", "carfax", "repairpal", "cargurus", "carscom"],
    unit: ["vehículos", "vehicles"],
  },
  hotel: {
    name: ["Hotel, turismo o renta vacacional", "Hotel, travel or vacation rental"],
    social: ["instagram", "facebook", "tiktok"],
    listings: ["tripadvisor", "booking", "expedia", "airbnb", "vrbo"],
    unit: ["reservaciones", "bookings"],
  },
  events: {
    name: ["Eventos o bodas", "Events or weddings"],
    social: ["instagram", "pinterest", "tiktok"],
    listings: ["theknot", "weddingwire", "eventbrite", "thumbtack", "yelp"],
    unit: ["eventos", "events"],
    highTicket: true,
  },
  pro: {
    name: ["Servicios profesionales", "Professional services"],
    social: ["linkedin", "facebook", "instagram"],
    listings: ["bbb", "clutch", "avvo", "yelp"],
    unit: ["clientes nuevos", "new clients"],
    highTicket: true,
  },
  industry: {
    name: ["Industria, mayoreo o distribución", "Industry, wholesale or distribution"],
    social: ["linkedin", "youtube", "facebook"],
    listings: ["thomasnet", "alibaba", "bbb"],
    unit: ["pedidos", "orders"],
    highTicket: true,
  },
  edu: {
    name: ["Educación o cursos", "Education or courses"],
    social: ["instagram", "facebook", "youtube"],
    listings: ["yelp", "niche", "eventbrite"],
    unit: ["alumnos", "students"],
  },
  other: {
    name: ["Otro", "Other"],
    social: [],
    listings: ["yelp", "bbb", "tripadvisor"],
    unit: ["clientes", "customers"],
  },
};

export const LISTING_NAMES: Record<string, string> = {
  apple: "Apple Maps",
  bing: "Bing Places",
  yelp: "Yelp",
  tripadvisor: "Tripadvisor",
  opentable: "OpenTable",
  doordash: "DoorDash",
  ubereats: "Uber Eats",
  grubhub: "Grubhub",
  roaminghunger: "Roaming Hunger",
  ezcater: "ezCater",
  weedmaps: "Weedmaps",
  leafly: "Leafly",
  healthgrades: "Healthgrades",
  zocdoc: "Zocdoc",
  webmd: "WebMD",
  realself: "RealSelf",
  booksy: "Booksy",
  fresha: "Fresha",
  vagaro: "Vagaro",
  styleseat: "StyleSeat",
  classpass: "ClassPass",
  mindbody: "Mindbody",
  angi: "Angi",
  houzz: "Houzz",
  thumbtack: "Thumbtack",
  bbb: "BBB",
  zillow: "Zillow",
  realtor: "Realtor.com",
  homes: "Homes.com",
  redfin: "Redfin",
  merchant: "Google Shopping",
  amazon: "Amazon",
  ebay: "eBay",
  walmart: "Walmart",
  backmarket: "Back Market",
  etsy: "Etsy",
  carfax: "CARFAX",
  repairpal: "RepairPal",
  cargurus: "CarGurus",
  carscom: "Cars.com",
  booking: "Booking.com",
  expedia: "Expedia",
  airbnb: "Airbnb",
  vrbo: "Vrbo",
  theknot: "The Knot",
  weddingwire: "WeddingWire",
  eventbrite: "Eventbrite",
  clutch: "Clutch",
  avvo: "Avvo",
  thomasnet: "Thomasnet",
  alibaba: "Alibaba",
  niche: "Niche",
};

export const SOCIAL_NAMES: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  youtube: "YouTube",
  linkedin: "LinkedIn",
  pinterest: "Pinterest",
  x: "X",
  threads: "Threads",
  snapchat: "Snapchat",
  reddit: "Reddit",
  nextdoor: "Nextdoor",
};

const YES_NO: readonly Option[] = [
  ["yes", "Sí", "Yes"],
  ["no", "No", "No"],
];
const YES_NO_UNSURE: readonly Option[] = [...YES_NO, ["unsure", "No sé", "Not sure"]];
const FOLLOWERS: readonly Option[] = [
  ["", "Seguidores", "Followers"],
  ["a", "Menos de 1,000", "Under 1,000"],
  ["b", "1,000 a 10,000", "1,000 to 10,000"],
  ["c", "10,000 a 50,000", "10,000 to 50,000"],
  ["d", "Más de 50,000", "Over 50,000"],
];
const AD_CHANNELS: readonly Option[] = [
  ["meta", "Facebook e Instagram", "Facebook and Instagram"],
  ["google", "Google", "Google"],
  ["tiktok", "TikTok", "TikTok"],
  ["youtube", "YouTube", "YouTube"],
  ["linkedin", "LinkedIn", "LinkedIn"],
  ["llm", "ChatGPT u otra IA", "ChatGPT or other AI"],
  ["print", "Impresos, radio o espectaculares", "Print, radio or billboards"],
  ["other", "Otro", "Other"],
];

export const industryOf = (a: Answers): Industry => INDUSTRIES[String(a.ind)] ?? INDUSTRIES.other;

const socialOptions = (a: Answers): Option[] => {
  const first = industryOf(a).social;
  const rest = Object.keys(SOCIAL_NAMES).filter((k) => !first.includes(k));
  return [...first, ...rest].map((k) => [k, SOCIAL_NAMES[k], SOCIAL_NAMES[k]]);
};

const listingOptions = (a: Answers): Option[] =>
  [...new Set([...industryOf(a).listings, "apple", "bing"])].map((k) => [
    k,
    LISTING_NAMES[k],
    LISTING_NAMES[k],
  ]);

const volumeQuestion = (a: Answers): Txt => {
  const { unit, highTicket } = industryOf(a);
  return highTicket
    ? [`¿Cuántos ${unit[0]} tienen en un mes normal?`, `How many ${unit[1]} in a normal month?`]
    : [
        `¿Cuántos ${unit[0]} atienden en una semana normal?`,
        `How many ${unit[1]} in a normal week?`,
      ];
};

const volumeOptions = (a: Answers): Option[] =>
  industryOf(a).highTicket
    ? [
        ["0", "1 a 2", "1 to 2"],
        ["1", "3 a 10", "3 to 10"],
        ["2", "11 a 30", "11 to 30"],
        ["3", "Más de 30", "Over 30"],
      ]
    : [
        ["0", "Menos de 50", "Under 50"],
        ["1", "50 a 200", "50 to 200"],
        ["2", "200 a 1,000", "200 to 1,000"],
        ["3", "Más de 1,000", "Over 1,000"],
      ];

/** Secciones en el orden en que se recorren. Su nombre sale en la barra de avance. */
export const SECTIONS: readonly Txt[] = [
  ["Empresa", "Business"],
  ["Operación", "Operation"],
  ["Presencia", "Presence"],
  ["Web", "Web"],
  ["Atención", "Service"],
  ["Metas", "Goals"],
  ["Tus datos", "Your details"],
];

export type Scene = { section: number; title?: Txt; fields: readonly Field[] };

/**
 * Una escena es una pantalla. La primera pregunta es el título; las demás
 * aparecen debajo cuando se cumple su condición. Si todas las preguntas
 * visibles son de una opción, la pantalla avanza sola al contestar con un toque.
 */
export const SCENES: readonly Scene[] = [
  // Empresa
  {
    section: 0,
    fields: [
      {
        id: "name",
        type: "text",
        short: true,
        required: true,
        question: ["¿Cómo se llama tu empresa?", "What's your business called?"],
        placeholder: ["Nombre de la empresa", "Business name"],
      },
    ],
  },
  {
    section: 0,
    fields: [
      {
        id: "ind",
        type: "one",
        short: true,
        required: true,
        question: ["¿A qué se dedican?", "What do you do?"],
        hint: [
          "Según tu giro, ajustamos las siguientes preguntas.",
          "We tailor the next questions to your industry.",
        ],
        options: () => Object.entries(INDUSTRIES).map(([id, i]) => [id, ...i.name] as const),
      },
      {
        id: "indx",
        type: "text",
        short: true,
        question: ["¿Cuál es tu giro?", "What is your industry?"],
        when: { ind: ["other"] },
      },
    ],
  },
  {
    section: 0,
    fields: [
      {
        id: "years",
        type: "one",
        short: true,
        question: ["¿Cuánto tiempo llevan operando?", "How long have you been operating?"],
        options: [
          ["0", "Menos de 1 año", "Under 1 year"],
          ["1", "1 a 2 años", "1 to 2 years"],
          ["2", "3 a 5 años", "3 to 5 years"],
          ["3", "6 a 10 años", "6 to 10 years"],
          ["4", "Más de 10 años", "Over 10 years"],
        ],
      },
    ],
  },
  {
    section: 0,
    fields: [
      {
        id: "area",
        type: "text",
        question: ["¿En qué ciudad y zona atienden?", "Which city and area do you serve?"],
        placeholder: ["Ciudad o zona", "City or area"],
      },
    ],
  },
  // Operación
  {
    section: 1,
    fields: [
      {
        id: "multi",
        type: "one",
        short: true,
        question: ["¿Tienen más de una sucursal?", "Do you have more than one location?"],
        options: YES_NO,
      },
    ],
  },
  {
    section: 1,
    fields: [
      {
        id: "cap",
        type: "cap",
        short: true,
        question: [
          "¿A qué porcentaje de su capacidad están vendiendo hoy?",
          "At what percentage of capacity are you selling today?",
        ],
        hint: [
          "100% significa que ya no podrían atender a nadie más.",
          "100% means you couldn't serve anyone else.",
        ],
        unless: { multi: ["yes"] },
      },
    ],
  },
  {
    section: 1,
    fields: [
      {
        id: "br",
        type: "br",
        short: true,
        question: [
          "¿A qué capacidad está vendiendo cada sucursal?",
          "At what capacity is each location selling?",
        ],
        hint: [
          "Marca cuál es la principal. 100% significa que ya no podría atender a nadie más.",
          "Mark the main one. 100% means it couldn't serve anyone else.",
        ],
        when: { multi: ["yes"] },
      },
    ],
  },
  {
    section: 1,
    fields: [
      {
        id: "limit",
        type: "many",
        question: ["¿Qué les impide vender más hoy?", "What keeps you from selling more today?"],
        options: [
          ["demand", "Faltan clientes", "Not enough customers"],
          ["staff", "Falta personal", "Not enough staff"],
          ["space", "Falta espacio", "Not enough space"],
          ["stock", "Falta inventario", "Not enough inventory"],
          ["hours", "Horarios flojos", "Slow hours or days"],
          ["follow", "Se pierden contactos sin seguimiento", "Leads lost without follow-up"],
          ["price", "Compiten por precio", "Competing on price"],
        ],
      },
    ],
  },
  {
    section: 1,
    fields: [
      {
        id: "team",
        type: "one",
        short: true,
        question: [
          "¿Cuántas personas trabajan en la empresa?",
          "How many people work in the business?",
        ],
        options: [
          ["0", "1 a 4", "1 to 4"],
          ["1", "5 a 14", "5 to 14"],
          ["2", "15 a 49", "15 to 49"],
          ["3", "50 o más", "50 or more"],
        ],
      },
    ],
  },
  {
    section: 1,
    fields: [
      { id: "vol", type: "one", short: true, question: volumeQuestion, options: volumeOptions },
    ],
  },
  {
    section: 1,
    fields: [
      {
        id: "trend",
        type: "one",
        short: true,
        question: [
          "Comparado con el año pasado, el negocio va…",
          "Compared with last year, business is…",
        ],
        options: [
          ["up", "Mejor", "Better"],
          ["same", "Igual", "About the same"],
          ["down", "Más bajo", "Slower"],
        ],
      },
    ],
  },
  {
    section: 1,
    fields: [
      {
        id: "push",
        type: "text",
        short: true,
        question: [
          "¿Qué producto o servicio quieren vender más?",
          "Which product or service do you want to sell more of?",
        ],
        placeholder: ["Producto o servicio", "Product or service"],
      },
    ],
  },
  // Presencia
  {
    section: 2,
    fields: [
      {
        id: "social",
        type: "many",
        short: true,
        question: [
          "¿Qué redes sociales tienen activas?",
          "Which social networks are you active on?",
        ],
        options: socialOptions,
        details: [
          { k: "u", short: true, placeholder: ["Usuario o link", "Username or link"] },
          { k: "f", select: FOLLOWERS },
        ],
      },
    ],
  },
  {
    section: 2,
    fields: [
      {
        id: "gbp",
        type: "one",
        short: true,
        question: ["¿Tienen ficha de Google Business?", "Do you have a Google Business Profile?"],
        hint: ["Es la que aparece en Google Maps.", "It's the one that shows up on Google Maps."],
        options: YES_NO_UNSURE,
      },
      {
        id: "gr",
        type: "pair",
        question: ["Calificación y reseñas en Google", "Google rating and reviews"],
        when: { gbp: ["yes"] },
      },
    ],
  },
  {
    section: 2,
    fields: [
      {
        id: "list",
        type: "many",
        short: true,
        question: [
          "¿En cuáles de estas plataformas aparecen?",
          "Which of these platforms are you on?",
        ],
        hint: [
          "Estas son las que importan para tu giro.",
          "These are the ones that matter in your industry.",
        ],
        options: listingOptions,
        details: [
          { k: "r", numeric: true, placeholder: ["Calificación", "Rating"] },
          { k: "n", numeric: true, placeholder: ["Reseñas", "Reviews"] },
        ],
      },
      {
        id: "listx",
        type: "text",
        question: ["¿Alguna otra plataforma o directorio?", "Any other platform or directory?"],
      },
    ],
  },
  {
    section: 2,
    fields: [
      {
        id: "ai",
        type: "one",
        short: true,
        question: [
          "Si alguien le pide una recomendación a ChatGPT, ¿aparecen ustedes?",
          "If someone asks ChatGPT for a recommendation, do you show up?",
        ],
        options: [
          ["yes", "Sí", "Yes"],
          ["no", "No", "No"],
          ["never", "Nunca lo he revisado", "I've never checked"],
        ],
      },
    ],
  },
  // Web
  {
    section: 3,
    fields: [
      {
        id: "web",
        type: "one",
        short: true,
        question: ["¿Tienen página web?", "Do you have a website?"],
        options: [
          ["yes", "Sí", "Yes"],
          ["wip", "En construcción", "In progress"],
          ["no", "No", "No"],
        ],
      },
      {
        id: "url",
        type: "text",
        short: true,
        question: ["Link de la página", "Website link"],
        when: { web: ["yes"] },
      },
      {
        id: "dom",
        type: "one",
        question: ["¿Ya tienen un dominio registrado?", "Do you already own a domain?"],
        options: YES_NO_UNSURE,
        when: { web: ["no", "wip"] },
      },
    ],
  },
  {
    section: 3,
    fields: [
      {
        id: "wtype",
        type: "one",
        question: ["¿Qué tipo de página es?", "What kind of website is it?"],
        options: [
          ["landing", "De una sola página", "Single page"],
          ["site", "Sitio con varias páginas", "Multi-page site"],
          ["store", "Tienda en línea", "Online store"],
          ["unsure", "No sé", "Not sure"],
        ],
        when: { web: ["yes"] },
      },
      {
        id: "sub",
        type: "one",
        question: [
          "¿Cada producto o servicio tiene su propia página?",
          "Does each product or service have its own page?",
        ],
        options: [
          ["yes", "Sí", "Yes"],
          ["some", "Algunos", "Some"],
          ["no", "No", "No"],
        ],
        when: { web: ["yes"], wtype: ["site", "store", "unsure"] },
      },
    ],
  },
  {
    section: 3,
    fields: [
      {
        id: "upd",
        type: "one",
        question: ["¿Cuándo la actualizaron por última vez?", "When was it last updated?"],
        options: [
          ["a", "Este mes", "This month"],
          ["b", "Este año", "This year"],
          ["c", "Hace más de un año", "Over a year ago"],
          ["d", "No sé", "Not sure"],
        ],
        when: { web: ["yes"] },
      },
      {
        id: "wleads",
        type: "one",
        short: true,
        question: ["¿La página les trae clientes?", "Does the website bring you customers?"],
        options: [
          ["yes", "Sí, seguido", "Yes, often"],
          ["some", "De vez en cuando", "Sometimes"],
          ["no", "No", "No"],
          ["unsure", "No lo medimos", "We don't track it"],
        ],
        when: { web: ["yes"] },
      },
    ],
  },
  {
    section: 3,
    fields: [
      {
        id: "wl",
        type: "many",
        question: ["¿En qué idiomas está?", "Which languages is it in?"],
        options: [
          ["en", "Inglés", "English"],
          ["es", "Español", "Spanish"],
          ["x", "Otro", "Other"],
        ],
        when: { web: ["yes"] },
      },
      {
        id: "acc",
        type: "many",
        question: ["¿A qué tienen acceso?", "What do you have access to?"],
        hint: [
          "Solo para saber. No necesitamos contraseñas.",
          "Just to know. We don't need any passwords.",
        ],
        options: [
          ["domain", "Dominio", "Domain"],
          ["host", "Hosting", "Hosting"],
          ["ga", "Google Analytics", "Google Analytics"],
          ["none", "No sé quién lo tiene", "Not sure who has it"],
        ],
        when: { web: ["yes"] },
      },
    ],
  },
  {
    section: 3,
    fields: [
      {
        id: "menu",
        type: "one",
        short: true,
        question: ["¿Su menú está en línea y actualizado?", "Is your menu online and up to date?"],
        options: [
          ["yes", "Sí", "Yes"],
          ["old", "Está desactualizado", "It's outdated"],
          ["no", "No", "No"],
        ],
        when: { ind: ["food", "truck", "dispensary"] },
      },
      {
        id: "orders",
        type: "many",
        question: ["¿Cómo reciben pedidos en línea?", "How do you take online orders?"],
        options: [
          ["own", "En nuestra página", "On our website"],
          ["apps", "Por apps", "Through apps"],
          ["msg", "Por mensaje", "By message"],
          ["none", "No recibimos", "We don't"],
        ],
        when: { ind: ["food", "truck", "dispensary"] },
      },
    ],
  },
  {
    section: 3,
    fields: [
      {
        id: "book",
        type: "one",
        short: true,
        question: ["¿Se puede reservar o agendar en línea?", "Can people book online?"],
        options: YES_NO,
        when: { ind: ["food", "health", "beauty", "fitness", "hotel", "auto"] },
      },
    ],
  },
  {
    section: 3,
    fields: [
      {
        id: "ecom",
        type: "many",
        short: true,
        question: ["¿Dónde venden en línea?", "Where do you sell online?"],
        options: [
          ["own", "Tienda propia", "Our own store"],
          ["mkt", "Amazon, eBay u otros", "Amazon, eBay or similar"],
          ["soc", "Redes sociales", "Social media"],
          ["none", "Solo en la tienda física", "Only in our physical store"],
        ],
        when: { ind: ["tech", "retail"] },
      },
      {
        id: "ship",
        type: "one",
        question: ["¿Hacen envíos?", "Do you ship?"],
        options: [
          ["local", "Solo local", "Local only"],
          ["us", "A todo el país", "Nationwide"],
          ["no", "No", "No"],
        ],
        when: { ind: ["tech", "retail", "industry"] },
      },
    ],
  },
  {
    section: 3,
    fields: [
      {
        id: "inv",
        type: "one",
        short: true,
        question: [
          "¿Sus propiedades aparecen en su propia página?",
          "Are your listings on your own website?",
        ],
        options: [
          ["yes", "Sí, actualizadas", "Yes, up to date"],
          ["some", "Algunas", "Some"],
          ["no", "No", "No"],
        ],
        when: { ind: ["realestate"] },
      },
    ],
  },
  {
    section: 3,
    fields: [
      {
        id: "quote",
        type: "many",
        short: true,
        question: ["¿Cómo les piden una cotización?", "How do people request a quote?"],
        options: [
          ["form", "Formulario", "Web form"],
          ["call", "Llamada", "Phone call"],
          ["msg", "Mensaje", "Message"],
          ["ref", "Solo por recomendación", "Referrals only"],
        ],
        when: { ind: ["contractor", "industry", "pro", "events"] },
      },
    ],
  },
  {
    section: 3,
    fields: [
      {
        id: "port",
        type: "one",
        question: [
          "¿Tienen fotos o video de sus trabajos?",
          "Do you have photos or video of your work?",
        ],
        options: [
          ["yes", "Sí, organizadas", "Yes, organized"],
          ["some", "Sí, pero sueltas", "Yes, but scattered"],
          ["no", "No", "No"],
        ],
        when: { ind: ["contractor", "events", "beauty", "realestate"] },
      },
    ],
  },
  {
    section: 3,
    fields: [
      {
        id: "b2b",
        type: "many",
        question: ["¿A quién le venden?", "Who do you sell to?"],
        options: [
          ["biz", "Empresas", "Businesses"],
          ["dist", "Distribuidores", "Distributors"],
          ["end", "Cliente final", "End customers"],
          ["gov", "Gobierno", "Government"],
        ],
        when: { ind: ["industry", "pro"] },
      },
    ],
  },
  // Atención
  {
    section: 4,
    fields: [
      {
        id: "ch",
        type: "many",
        short: true,
        question: ["¿Por dónde los contactan sus clientes?", "How do customers contact you?"],
        options: [
          ["phone", "Teléfono", "Phone"],
          ["whatsapp", "WhatsApp", "WhatsApp"],
          ["sms", "SMS", "Text message"],
          ["email", "Correo", "Email"],
          ["telegram", "Telegram", "Telegram"],
          ["dm", "Mensajes en redes", "Social media DMs"],
          ["chat", "Chat en la web", "Website chat"],
        ],
        details: [
          { k: "u", placeholder: ["Número, usuario o correo", "Number, username or email"] },
        ],
      },
    ],
  },
  {
    section: 4,
    fields: [
      {
        id: "bot",
        type: "one",
        short: true,
        question: ["¿Su WhatsApp responde solo?", "Does your WhatsApp reply automatically?"],
        options: [
          ["no", "No, contesta una persona", "No, a person replies"],
          ["flow", "Sí, con menú de opciones", "Yes, with a menu of options"],
          ["ai", "Sí, con inteligencia artificial", "Yes, with AI"],
        ],
        when: { ch: ["whatsapp"] },
      },
    ],
  },
  {
    section: 4,
    fields: [
      {
        id: "reply",
        type: "one",
        short: true,
        question: [
          "¿Cuánto tardan en contestar un mensaje?",
          "How long do you take to answer a message?",
        ],
        options: [
          ["a", "Minutos", "Minutes"],
          ["b", "Un par de horas", "A couple of hours"],
          ["c", "El mismo día", "Same day"],
          ["d", "Un día o más", "A day or more"],
        ],
      },
    ],
  },
  {
    section: 4,
    fields: [
      {
        id: "same",
        type: "one",
        question: [
          "¿Teléfono, dirección y horario son iguales en todas sus redes y fichas?",
          "Are your phone, address and hours the same on every profile?",
        ],
        options: YES_NO_UNSURE,
      },
    ],
  },
  {
    section: 4,
    fields: [
      {
        id: "fol",
        type: "one",
        question: ["¿Quién da seguimiento a los interesados?", "Who follows up with leads?"],
        options: [
          ["sales", "Una persona de ventas", "A salesperson"],
          ["owner", "El dueño", "The owner"],
          ["any", "Quien esté disponible", "Whoever is available"],
          ["none", "Nadie en especial", "Nobody in particular"],
        ],
      },
      {
        id: "crm",
        type: "one",
        question: ["¿Dónde guardan los datos de sus clientes?", "Where do you keep customer data?"],
        options: [
          ["crm", "En un CRM", "In a CRM"],
          ["sheet", "En Excel o libreta", "In a spreadsheet or notebook"],
          ["phone", "En el celular", "On a phone"],
          ["none", "No los guardamos", "We don't keep it"],
        ],
      },
    ],
  },
  // Metas
  {
    section: 5,
    fields: [
      {
        id: "ads",
        type: "one",
        short: true,
        question: ["¿Hacen publicidad?", "Do you advertise?"],
        options: [
          ["now", "Sí, ahora", "Yes, now"],
          ["past", "Antes sí, ya no", "We used to"],
          ["never", "Nunca", "Never"],
        ],
      },
      {
        id: "adsw",
        type: "many",
        question: ["¿Dónde?", "Where?"],
        options: AD_CHANNELS,
        when: { ads: ["now", "past"] },
      },
      {
        id: "adsr",
        type: "one",
        question: ["¿Qué resultado les dio?", "How did it work?"],
        options: [
          ["good", "Bueno", "Well"],
          ["mid", "Regular", "So-so"],
          ["bad", "Malo", "Poorly"],
          ["unk", "No lo medimos", "We didn't track it"],
        ],
        when: { ads: ["now", "past"] },
      },
    ],
  },
  {
    section: 5,
    fields: [
      {
        id: "agency",
        type: "one",
        question: ["¿Han trabajado con una agencia?", "Have you worked with an agency?"],
        options: [
          ["now", "Sí, actualmente", "Yes, currently"],
          ["past", "Sí, antes", "Yes, before"],
          ["no", "No", "No"],
        ],
      },
      {
        id: "agw",
        type: "text",
        question: [
          "¿Qué les gustó y qué no de la agencia?",
          "What did you like and dislike about the agency?",
        ],
        when: { agency: ["now", "past"] },
      },
    ],
  },
  {
    section: 5,
    fields: [
      {
        id: "goal",
        type: "many",
        short: true,
        question: [
          "¿Qué quieren lograr en los próximos 6 meses?",
          "What do you want to achieve in the next 6 months?",
        ],
        options: [
          ["more", "Más clientes", "More customers"],
          ["ticket", "Vender más caro o mejor", "Higher-value sales"],
          ["open", "Abrir otra sucursal", "Open another location"],
          ["brand", "Que la marca se conozca", "Build brand awareness"],
          ["slow", "Llenar días u horas flojas", "Fill slow days or hours"],
          ["back", "Que los clientes regresen", "Get customers to come back"],
          ["auto", "Ahorrar tiempo y automatizar", "Save time and automate"],
        ],
      },
    ],
  },
  {
    section: 5,
    fields: [
      {
        id: "capto",
        type: "cap",
        question: ["¿A qué capacidad quieren llegar?", "What capacity do you want to reach?"],
      },
    ],
  },
  {
    section: 5,
    fields: [
      {
        id: "pace",
        type: "one",
        short: true,
        question: ["¿A qué ritmo quieren crecer?", "How fast do you want to grow?"],
        options: [
          ["test", "Empezar poco a poco", "Start small"],
          ["steady", "A paso constante", "Steady pace"],
          ["fast", "Lo más rápido posible", "As fast as possible"],
        ],
      },
    ],
  },
  {
    section: 5,
    fields: [
      {
        id: "start",
        type: "one",
        short: true,
        question: ["¿Cuándo quieren empezar?", "When do you want to start?"],
        options: [
          ["now", "Este mes", "This month"],
          ["soon", "En 1 a 3 meses", "In 1 to 3 months"],
          ["later", "Solo estoy explorando", "Just exploring"],
        ],
      },
    ],
  },
  {
    section: 5,
    fields: [
      {
        id: "comp",
        type: "text",
        question: [
          "¿Quiénes son sus 3 competidores principales?",
          "Who are your top 3 competitors?",
        ],
        placeholder: ["Nombres o links", "Names or links"],
      },
    ],
  },
  {
    section: 5,
    fields: [
      {
        id: "extra",
        type: "area",
        short: true,
        question: ["¿Algo más que debamos saber?", "Anything else we should know?"],
      },
    ],
  },
  // Tus datos
  {
    section: 6,
    fields: [
      {
        id: "decide",
        type: "one",
        short: true,
        question: [
          "¿Quién toma las decisiones de marketing?",
          "Who makes the marketing decisions?",
        ],
        options: [
          ["me", "Yo", "I do"],
          ["shared", "Yo junto con alguien más", "Me and someone else"],
          ["other", "Otra persona", "Someone else"],
        ],
      },
    ],
  },
  {
    section: 6,
    title: ["¿A quién le mandamos el diagnóstico?", "Who should we send the review to?"],
    fields: [
      {
        id: "who",
        type: "text",
        short: true,
        required: true,
        question: ["Tu nombre", "Your name"],
      },
      { id: "role", type: "text", question: ["Tu puesto", "Your role"] },
      {
        id: "reach",
        type: "text",
        short: true,
        required: true,
        question: ["Tu teléfono o correo", "Your phone or email"],
        hint: ["Para mandarte tu diagnóstico.", "So we can send you your review."],
      },
    ],
  },
];

export const FIELDS: readonly Field[] = SCENES.flatMap((s) => s.fields);

export const pick = (text: Txt, lang: Lang): string => text[lang === "es" ? 0 : 1];
export const optionLabel = (o: Option, lang: Lang): string => o[lang === "es" ? 1 : 2];
export const questionOf = (f: Field, a: Answers): Txt =>
  typeof f.question === "function" ? f.question(a) : f.question;
export const optionsOf = (f: Field, a: Answers): readonly Option[] =>
  typeof f.options === "function" ? f.options(a) : (f.options ?? []);

const matches = (c: Condition, a: Answers): boolean =>
  Object.entries(c).every(([id, values]) => {
    const v = a[id];
    return Array.isArray(v)
      ? v.some((x) => typeof x === "string" && values.includes(x))
      : values.includes(String(v));
  });

export const isVisible = (f: Field, a: Answers, short = false): boolean =>
  (!short || !!f.short) && (!f.when || matches(f.when, a)) && (!f.unless || !matches(f.unless, a));

export const hasAnswer = (f: Field, a: Answers): boolean => {
  const v = a[f.id];
  if (f.type === "br") return ((v as Location[]) ?? []).some((b) => b.n || b.c != null);
  if (f.type === "pair") return !!(v as Rating)?.r || !!(v as Rating)?.n;
  if (Array.isArray(v)) return v.length > 0;
  return v != null && String(v).trim() !== "";
};

/** Pantallas que le tocan a esta persona según lo que ha contestado. */
export const visibleScenes = (a: Answers, short = false): Scene[] =>
  SCENES.filter((s) => s.fields.some((f) => isVisible(f, a, short)));

export const capacityWord = (v: number): Txt => {
  if (v >= 90) return ["A tope", "Full"];
  if (v >= 70) return ["Casi lleno", "Almost full"];
  if (v >= 40) return ["Va bien, pero cabe más", "Doing well, with room for more"];
  return ["Hay mucho espacio para crecer", "Plenty of room to grow"];
};

/** Quita lo que ya no aplica: si cambió de giro, se van las respuestas del anterior. */
export function cleanAnswers(a: Answers): Answers {
  const out: Answers = {};
  for (const f of FIELDS) {
    if (!isVisible(f, a) || !hasAnswer(f, a)) continue;
    const v = a[f.id];
    const valid = optionsOf(f, a).map((o) => o[0]);
    if (f.type === "one") {
      if (valid.includes(String(v))) out[f.id] = v;
    } else if (f.type === "many") {
      const kept = (v as string[]).filter((x) => valid.includes(x));
      if (!kept.length) continue;
      out[f.id] = kept;
      const details = Object.entries((a[`${f.id}D`] as DetailMap) ?? {});
      const own = details.filter(([k]) => kept.includes(k));
      if (f.details && own.length) out[`${f.id}D`] = Object.fromEntries(own);
    } else if (f.type === "br") {
      out[f.id] = (v as Location[]).filter((b) => b.n || b.c != null);
    } else {
      out[f.id] = typeof v === "string" ? v.trim() : v;
    }
  }
  return out;
}

export function answerText(f: Field, a: Answers, lang: Lang): string {
  const v = a[f.id];
  const reviews = pick(["reseñas", "reviews"], lang);
  const label = (id: string) => {
    const o = optionsOf(f, a).find((x) => x[0] === id);
    return o ? optionLabel(o, lang) : id;
  };
  if (f.type === "one") return label(String(v));
  if (f.type === "cap") return `${v}%`;
  if (f.type === "pair") {
    const { r, n } = v as Rating;
    return [r && `${r}/5`, n && `${n} ${reviews}`].filter(Boolean).join(", ");
  }
  if (f.type === "br")
    return (v as Location[])
      .map((b, i) => {
        const name = b.n || `${pick(["Sucursal", "Location"], lang)} ${i + 1}`;
        const value = b.c != null ? `${b.c}%` : pick(["sin dato", "not given"], lang);
        return `${name}: ${value}${b.m ? ` (${pick(["principal", "main"], lang)})` : ""}`;
      })
      .join("; ");
  if (f.type === "many") {
    const details = (a[`${f.id}D`] as DetailMap) ?? {};
    const extra = (id: string) =>
      (f.details ?? [])
        .map((d) => {
          const x = details[id]?.[d.k];
          if (!x) return "";
          const o = d.select?.find((s) => s[0] === x);
          if (o) return optionLabel(o, lang);
          if (d.k === "r") return `${x}/5`;
          return d.k === "n" ? `${x} ${reviews}` : x;
        })
        .filter(Boolean)
        .join(", ");
    return (v as string[]).map((id) => label(id) + (extra(id) ? ` (${extra(id)})` : "")).join(", ");
  }
  return String(v);
}

/** Respuestas en texto, agrupadas por sección. */
export function answersText(a: Answers, lang: Lang): string {
  return SECTIONS.map((section, i) => {
    const lines = SCENES.filter((s) => s.section === i)
      .flatMap((s) => s.fields)
      .filter((f) => isVisible(f, a) && hasAnswer(f, a))
      .map((f) => `- ${pick(questionOf(f, a), lang)} ${answerText(f, a, lang)}`);
    return lines.length ? `${pick(section, lang)}\n${lines.join("\n")}` : "";
  })
    .filter(Boolean)
    .join("\n\n");
}

/** Código que el panel interno importa con "Pegar respuestas". */
export function encodeAnswers(a: Answers, lang: Lang): string {
  let bytes = "";
  for (const c of new TextEncoder().encode(JSON.stringify({ l: lang, a })))
    bytes += String.fromCharCode(c);
  const body = btoa(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return `APH1.${body}.`;
}
