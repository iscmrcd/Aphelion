/**
 * Encuesta para clientes: aphelion.mx/encuesta (español) y aphelion.mx/survey (inglés).
 *
 * Este archivo es la única fuente de las preguntas, su orden y cuándo aparece
 * cada una. Lo que cambia de un giro a otro está en survey-industries.ts y el
 * resultado que se muestra al final, en survey-findings.ts. La interfaz
 * (src/components/survey/Survey.tsx) solo lo dibuja.
 * Después de cambiarlo, regenera la guía de lectura: bun scripts/survey-flow.mjs
 *
 * Reglas para editar:
 * - Todo texto va como [español, inglés].
 * - Los `id` de campos y opciones son un contrato con el panel interno de
 *   Aphelion, que lee las respuestas. Se pueden agregar; no renombrar ni reusar.
 * - `short: true` sale en la versión pública. Sin eso, la pregunta es solo de la
 *   versión larga, que el equipo llena con el cliente.
 * - No se pregunta dinero. Se pregunta a qué capacidad está vendiendo el negocio.
 */

import {
  BEST_MONTH,
  INDUSTRIES,
  LISTING_NAMES,
  SOCIAL_NAMES,
  SOURCE_NAMES,
  type Industry,
  type Option,
  type Txt,
} from "./survey-industries";

export type { Industry, Option, Txt } from "./survey-industries";
export type Lang = "es" | "en";

/** n = nombre o zona, c = qué tan llena está, 0-100 (null = sin contestar), m = es la principal. */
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
 * br = lista de ubicaciones, cada una con su barra · pair = calificación y número de reseñas
 */
export type FieldType = "one" | "many" | "text" | "area" | "cap" | "br" | "pair";

/** Texto fijo, o uno que depende de lo que ya contestó. */
type Text = Txt | ((a: Answers) => Txt);

export type Field = {
  id: string;
  type: FieldType;
  short?: boolean;
  required?: boolean;
  question: Text;
  hint?: Text;
  placeholder?: Text;
  options?: readonly Option[] | ((a: Answers) => readonly Option[]);
  /** En `many`, cuántas se pueden elegir. Al pasarse se quita la primera. */
  max?: number;
  /** Comentario corto que aparece al contestar. */
  note?: (a: Answers) => Txt | undefined;
  /** Datos extra por cada opción marcada (usuario, calificación…). */
  details?: readonly Detail[];
  when?: Condition;
  unless?: Condition;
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

const UNSURE: Option = ["unsure", "No sé", "Not sure"];

/** Nombre del negocio para usarlo dentro de una pregunta. */
const business = (a: Answers): Txt => {
  const name = String(a.name ?? "").trim();
  return name && name.length <= 26 ? [name, name] : ["el negocio", "business"];
};

const named = (names: Record<string, string>, ids: readonly string[]): Option[] =>
  ids.map((id) => [id, names[id], names[id]]);

const socialOptions = (a: Answers): Option[] => {
  const first = industryOf(a).social;
  return named(SOCIAL_NAMES, [...new Set([...first, ...Object.keys(SOCIAL_NAMES)])]);
};

const listingOptions = (a: Answers): Option[] =>
  named(LISTING_NAMES, [...industryOf(a).listings, "apple", "bing"]);

const goalOptions = (a: Answers): Option[] => [
  ...industryOf(a).goals,
  ["unsure", "No sé, quiero su opinión", "Not sure, I want your opinion"],
];

const sourceOptions = (a: Answers): Option[] => [
  ...industryOf(a).sources.map((id): Option => [id, ...SOURCE_NAMES[id]]),
  UNSURE,
];

const sourceNote = (a: Answers): Txt | undefined =>
  Array.isArray(a.origin) && a.origin.length === 1 && a.origin[0] === "ref"
    ? ["Buena señal: la gente los recomienda.", "Good sign: people recommend you."]
    : undefined;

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

/** Giros que venden inventario; a los demás no se les pregunta por él. */
const HAS_STOCK = ["tech", "retail", "grocery", "dealer", "dispensary", "industry", "auto"];

const limitOptions = (a: Answers): Option[] => [
  ["demand", "Faltan clientes", "Not enough customers"],
  ["staff", "Falta personal", "Not enough staff"],
  ["space", "Falta espacio", "Not enough space"],
  ...(HAS_STOCK.includes(String(a.ind))
    ? [["stock", "Falta inventario", "Not enough inventory"] as const]
    : []),
  ["hours", "Hay días u horas flojas", "Slow days or hours"],
  ["follow", "Se pierden interesados sin seguimiento", "Leads lost without follow-up"],
  ["price", "Compiten por precio", "Competing on price"],
];

/** Giros donde casi siempre preguntan antes de comprar. */
const ASKS_FIRST = [
  "contractor",
  "home",
  "realestate",
  "dealer",
  "tours",
  "events",
  "pro",
  "industry",
  "edu",
];

/** Secciones en el orden en que se recorren. Su nombre sale en la barra de avance. */
export const SECTIONS: readonly Txt[] = [
  ["Tu negocio", "Your business"],
  ["Hoy", "Today"],
  ["En línea", "Online"],
  ["Clientes", "Customers"],
  ["Lo que sigue", "What's next"],
];

export type Scene = { section: number; title?: Txt; fields: readonly Field[] };

/**
 * Una escena es una pantalla. La primera pregunta es el título; las demás
 * aparecen debajo cuando se cumple su condición. Si todas las preguntas
 * visibles son de una opción, la pantalla avanza sola al contestar con un toque.
 */
export const SCENES: readonly Scene[] = [
  // Tu negocio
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
        question: ["¿Qué tipo de negocio es?", "What kind of business is it?"],
        hint: ["Las preguntas que siguen dependen de esto.", "The next questions depend on this."],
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
        id: "goal",
        type: "many",
        short: true,
        max: 2,
        question: ["¿Qué les gustaría lograr primero?", "What would you like to achieve first?"],
        hint: ["Elige hasta dos.", "Choose up to two."],
        options: goalOptions,
      },
    ],
  },
  {
    section: 0,
    fields: [
      {
        id: "push",
        type: "text",
        short: true,
        question: ["¿Qué les conviene vender más?", "What do you want to sell more of?"],
        placeholder: (a) => industryOf(a).example,
      },
    ],
  },
  // Hoy
  {
    section: 1,
    fields: [
      {
        id: "multi",
        type: "one",
        short: true,
        question: (a) => industryOf(a).places,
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
        question: (a) => industryOf(a).load.question,
        hint: (a) => industryOf(a).load.hint,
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
        question: (a) => industryOf(a).load.each,
        hint: (a) => industryOf(a).load.hint,
        when: { multi: ["yes"] },
      },
    ],
  },
  {
    section: 1,
    fields: [
      {
        id: "origin",
        type: "many",
        short: true,
        max: 3,
        question: [
          "¿Cómo los encuentra la mayoría de sus clientes?",
          "How do most of your customers find you?",
        ],
        hint: ["Elige hasta tres.", "Choose up to three."],
        options: sourceOptions,
        note: sourceNote,
      },
    ],
  },
  {
    section: 1,
    fields: [
      {
        id: "trend",
        type: "one",
        short: true,
        question: (a) => {
          const [es, en] = business(a);
          return [
            `¿Cómo va ${es} comparado con el año pasado?`,
            `How is ${en} doing compared with last year?`,
          ];
        },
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
        id: "limit",
        type: "many",
        question: ["¿Qué les impide vender más hoy?", "What keeps you from selling more today?"],
        options: limitOptions,
      },
    ],
  },
  {
    section: 1,
    fields: [{ id: "vol", type: "one", question: volumeQuestion, options: volumeOptions }],
  },
  {
    section: 1,
    fields: [
      {
        id: "freq",
        type: "one",
        question: ["¿Cada cuánto regresa un cliente?", "How often does a customer come back?"],
        options: [
          ["week", "Cada semana", "Every week"],
          ["month", "Cada mes", "Every month"],
          ["year", "Unas veces al año", "A few times a year"],
          ["once", "Casi siempre es una sola vez", "Usually just once"],
        ],
        unless: { ind: ["contractor", "realestate", "dealer", "events"] },
      },
    ],
  },
  {
    section: 1,
    fields: [
      {
        id: "why",
        type: "text",
        question: [
          "¿Por qué los eligen a ustedes y no a otro?",
          "Why do people choose you over others?",
        ],
        placeholder: ["En sus palabras", "In your own words"],
      },
    ],
  },
  // En línea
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
    title: ["¿Dónde los pueden encontrar?", "Where can people find you?"],
    fields: [
      {
        id: "gbp",
        type: "one",
        short: true,
        question: ["¿Tienen ficha de Google Business?", "Do you have a Google Business Profile?"],
        hint: ["Es la que aparece en Google Maps.", "It's the one that shows up on Google Maps."],
        options: YES_NO_UNSURE,
        note: (a) =>
          a.gbp === "no"
            ? [
                "Es gratis y de lo más rápido de arreglar.",
                "It's free and one of the quickest things to fix.",
              ]
            : undefined,
      },
      {
        id: "gr",
        type: "pair",
        question: ["Calificación y reseñas en Google", "Google rating and reviews"],
        when: { gbp: ["yes"] },
      },
      {
        id: "list",
        type: "many",
        short: true,
        question: [
          "¿En cuáles de estas plataformas aparecen?",
          "Which of these platforms are you on?",
        ],
        hint: ["Son las que más se usan en su giro.", "The ones people use most in your industry."],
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
  {
    section: 2,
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
    section: 2,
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
    section: 2,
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
    section: 2,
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
    section: 2,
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
        when: { ind: ["food", "cafe", "bar", "truck", "dispensary"] },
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
        when: { ind: ["food", "cafe", "truck", "dispensary", "grocery"] },
      },
    ],
  },
  {
    section: 2,
    fields: [
      {
        id: "book",
        type: "one",
        short: true,
        question: ["¿Se puede reservar o agendar en línea?", "Can people book online?"],
        options: YES_NO,
        when: { ind: ["food", "bar", "health", "beauty", "fitness", "hotel", "tours", "auto"] },
      },
    ],
  },
  {
    section: 2,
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
    section: 2,
    fields: [
      {
        id: "inv",
        type: "one",
        short: true,
        question: (a) =>
          a.ind === "dealer"
            ? [
                "¿Sus autos aparecen en su propia página?",
                "Are your cars listed on your own website?",
              ]
            : [
                "¿Sus propiedades aparecen en su propia página?",
                "Are your listings on your own website?",
              ],
        options: [
          ["yes", "Sí, al día", "Yes, up to date"],
          ["some", "Algunos", "Some"],
          ["no", "No", "No"],
        ],
        when: { ind: ["realestate", "dealer"], web: ["yes"] },
      },
    ],
  },
  {
    section: 2,
    fields: [
      {
        id: "quote",
        type: "many",
        short: true,
        question: [
          "¿Cómo les piden informes o una cotización?",
          "How do people ask for information or a quote?",
        ],
        options: [
          ["form", "Formulario", "Web form"],
          ["call", "Llamada", "Phone call"],
          ["msg", "Mensaje", "Message"],
          ["ref", "Solo por recomendación", "Referrals only"],
        ],
        when: { ind: ["contractor", "home", "industry", "pro", "events"] },
      },
    ],
  },
  {
    section: 2,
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
        when: { ind: ["contractor", "events", "home", "beauty", "realestate"] },
      },
    ],
  },
  {
    section: 2,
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
  // Clientes
  {
    section: 3,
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
    section: 3,
    fields: [
      {
        id: "bot",
        type: "one",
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
    section: 3,
    fields: [
      {
        id: "reply",
        type: "one",
        short: true,
        question: (a) =>
          ASKS_FIRST.includes(String(a.ind))
            ? [
                "Cuando alguien pide informes, ¿cuánto tardan en contestar?",
                "When someone asks for information, how long do you take to reply?",
              ]
            : [
                "Cuando alguien les escribe, ¿cuánto tardan en contestar?",
                "When someone messages you, how long do you take to reply?",
              ],
        options: [
          ["a", "Minutos", "Minutes"],
          ["b", "Un par de horas", "A couple of hours"],
          ["c", "El mismo día", "Same day"],
          ["d", "Un día o más", "A day or more"],
          ["few", "Casi nadie nos escribe", "We rarely get messages"],
        ],
      },
    ],
  },
  {
    section: 3,
    fields: [
      {
        id: "clang",
        type: "one",
        short: true,
        question: [
          "¿En qué idioma atienden a sus clientes?",
          "What language do you serve customers in?",
        ],
        options: [
          ["en", "Inglés", "English"],
          ["es", "Español", "Spanish"],
          ["both", "En los dos", "Both"],
          ["other", "También en otros", "Others too"],
        ],
      },
    ],
  },
  {
    section: 3,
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
    section: 3,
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
  // Lo que sigue
  {
    section: 4,
    title: ["¿Cómo hacen hoy su marketing?", "How do you do your marketing today?"],
    fields: [
      {
        id: "mkt",
        type: "one",
        short: true,
        question: ["¿Quién se encarga del marketing?", "Who handles your marketing?"],
        options: [
          ["owner", "El dueño", "The owner"],
          ["staff", "Alguien del equipo", "Someone on the team"],
          ["agency", "Agencia o freelancer", "Agency or freelancer"],
          ["none", "Nadie por ahora", "Nobody for now"],
        ],
      },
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
    section: 4,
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
        unless: { mkt: ["agency"] },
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
    section: 4,
    fields: [
      {
        id: "capto",
        type: "cap",
        question: [
          "¿Qué tan llenos quieren estar en 6 meses?",
          "How full do you want to be in 6 months?",
        ],
        unless: { ind: BEST_MONTH },
      },
    ],
  },
  {
    section: 4,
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
    section: 4,
    title: ["Cuéntanos de tu equipo", "Tell us about your team"],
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
    section: 4,
    fields: [
      {
        id: "area",
        type: "text",
        question: ["¿En qué ciudad y zona atienden?", "Which city and area do you serve?"],
        placeholder: ["Ciudad o zona", "City or area"],
      },
    ],
  },
  {
    section: 4,
    title: ["Hablemos de tiempos", "Let's talk timing"],
    fields: [
      {
        id: "start",
        type: "one",
        short: true,
        question: ["¿Cuándo quieren empezar?", "When do you want to start?"],
        options: [
          ["now", "Este mes", "This month"],
          ["soon", "En 1 a 3 meses", "In 1 to 3 months"],
          ["later", "Solo estoy viendo", "Just looking"],
        ],
      },
      {
        id: "pace",
        type: "one",
        short: true,
        question: ["¿A qué ritmo?", "At what pace?"],
        options: [
          ["test", "Empezar poco a poco", "Start small"],
          ["steady", "A paso constante", "Steady pace"],
          ["fast", "Lo más rápido posible", "As fast as possible"],
        ],
      },
    ],
  },
  {
    section: 4,
    fields: [
      {
        id: "extra",
        type: "area",
        question: ["¿Algo más que debamos saber?", "Anything else we should know?"],
      },
    ],
  },
  {
    section: 4,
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
    section: 4,
    title: ["¿A quién le mandamos el resultado?", "Who should we send the results to?"],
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
      {
        id: "via",
        type: "one",
        short: true,
        question: ["¿Cómo prefieres que te busquemos?", "How should we contact you?"],
        options: [
          ["whatsapp", "WhatsApp", "WhatsApp"],
          ["call", "Llamada", "Phone call"],
          ["email", "Correo", "Email"],
        ],
      },
      {
        id: "hour",
        type: "one",
        short: true,
        question: ["¿A qué hora te queda mejor?", "What time works best?"],
        options: [
          ["am", "En la mañana", "Morning"],
          ["pm", "En la tarde", "Afternoon"],
          ["any", "A cualquier hora", "Any time"],
        ],
        when: { via: ["whatsapp", "call"] },
      },
    ],
  },
];

export const FIELDS: readonly Field[] = SCENES.flatMap((s) => s.fields);

export const pick = (text: Txt, lang: Lang): string => text[lang === "es" ? 0 : 1];
export const optionLabel = (o: Option, lang: Lang): string => o[lang === "es" ? 1 : 2];
const resolve = (text: Text, a: Answers): Txt => (typeof text === "function" ? text(a) : text);
export const questionOf = (f: Field, a: Answers): Txt => resolve(f.question, a);
export const hintOf = (f: Field, a: Answers): Txt | undefined => f.hint && resolve(f.hint, a);
export const placeholderOf = (f: Field, a: Answers): Txt | undefined =>
  f.placeholder && resolve(f.placeholder, a);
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

/** Comentario junto a la barra, según si se mide contra su capacidad o su mejor mes. */
export function loadNote(value: number, a: Answers): Txt {
  const free = 100 - value;
  if (industryOf(a).load.best) {
    if (value >= 90) return ["Como en su mejor mes.", "Right at your best month."];
    if (value >= 70) return ["Cerca de su mejor mes.", "Close to your best month."];
    if (value >= 50)
      return [
        "Ya vendieron más que esto. Se puede repetir.",
        "You've sold more before. It can happen again.",
      ];
    return [
      "Su mejor mes fue más del doble. Se puede repetir.",
      "Your best month was over double. It can happen again.",
    ];
  }
  if (value >= 90) return ["Están a tope.", "You're at full capacity."];
  if (value >= 70)
    return [`Casi llenos. Queda ${free}% libre.`, `Almost full. ${free}% still open.`];
  if (value >= 50)
    return [
      `Queda ${free}% libre: ahí está su crecimiento.`,
      `${free}% still open: that's your room to grow.`,
    ];
  return [
    "Más de la mitad libre. Hay mucho por ganar.",
    "More than half still open. Plenty to gain.",
  ];
}

/** Al cambiar de giro, quita las respuestas que ya no están entre sus opciones. */
export function dropInvalidOptions(a: Answers): Answers {
  const out = { ...a };
  for (const f of FIELDS) {
    if (typeof f.options !== "function" || f.id === "ind") continue;
    const valid = f.options(a).map((o) => o[0]);
    const v = out[f.id];
    if (Array.isArray(v)) out[f.id] = (v as string[]).filter((x) => valid.includes(x));
    else if (v != null && !valid.includes(String(v))) delete out[f.id];
  }
  return out;
}

/**
 * Cambia el giro. La meta se vuelve a preguntar, porque el mismo id se dice
 * distinto en cada giro; lo demás se conserva si sigue entre las opciones.
 */
export function withIndustry(a: Answers, ind: string, indx?: string): Answers {
  const next: Answers = { ...a, ind, ...(indx ? { indx } : {}) };
  if (a.ind !== ind) delete next.goal;
  return dropInvalidOptions(next);
}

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
        const name = b.n || `${pick(["Ubicación", "Location"], lang)} ${i + 1}`;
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
