/**
 * Lo que cambia de un giro a otro en la encuesta (/encuesta y /survey).
 *
 * Regla principal: nadie debe leer una opción que no aplica a su negocio. Por
 * eso metas, fuentes de clientes y capacidad se escriben aquí giro por giro, con
 * las palabras que usa ese dueño, y no en una lista general.
 *
 * Los `id` se guardan con las respuestas: se pueden agregar, no renombrar.
 * Un mismo id de meta (slow, back, open…) puede decirse distinto en cada giro.
 */

export type Txt = readonly [es: string, en: string];
export type Option = readonly [id: string, es: string, en: string];

export type Industry = {
  name: Txt;
  /** Palabras con las que alguien buscaría este giro, sin acentos. */
  keywords: string;
  /** Redes que se muestran primero. */
  social: readonly string[];
  /** Plataformas y directorios que sí le sirven. */
  listings: readonly string[];
  /** De dónde pueden llegar sus clientes (ver SOURCE_NAMES). */
  sources: readonly string[];
  /** Qué podría querer lograr primero. */
  goals: readonly Option[];
  /** Qué tan lleno está. `best` compara con su mejor mes: una tienda no "se llena". */
  load: { question: Txt; each: Txt; hint: Txt; best?: boolean };
  /** Cómo se pregunta si tiene más de una ubicación. */
  places: Txt;
  /** Ejemplos de lo que podría querer vender más. */
  example: Txt;
  /** Qué se cuenta al preguntar volumen. */
  unit: Txt;
  /** Pocos clientes de ticket alto: el volumen se pregunta por mes. */
  highTicket?: boolean;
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
  instacart: "Instacart",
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
  autotrader: "Autotrader",
  booking: "Booking.com",
  expedia: "Expedia",
  airbnb: "Airbnb",
  vrbo: "Vrbo",
  viator: "Viator",
  getyourguide: "GetYourGuide",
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

/** Fuentes de clientes. Cada giro elige cuáles le tocan. */
export const SOURCE_NAMES: Record<string, Txt> = {
  ref: ["Los recomiendan", "Word of mouth"],
  repeat: ["Ya nos conocían", "They already knew us"],
  walk: ["Pasan por el local", "They walk or drive by"],
  street: ["Nos encuentran en la calle", "They find us on the street"],
  google: ["Google o Google Maps", "Google or Google Maps"],
  social: ["Redes sociales", "Social media"],
  ads: ["Anuncios", "Ads"],
  delivery: ["Apps de entrega", "Delivery apps"],
  fairs: ["Ferias y eventos", "Fairs and events"],
  menus: ["Weedmaps o Leafly", "Weedmaps or Leafly"],
  insurers: ["Seguros o directorios médicos", "Insurance or medical directories"],
  salonapps: ["Booksy, Fresha u otra app", "Booksy, Fresha or another app"],
  fitapps: ["ClassPass u otra app", "ClassPass or another app"],
  trades: ["Angi, Thumbtack u otro directorio", "Angi, Thumbtack or another directory"],
  builders: ["Constructoras o arquitectos", "Builders or architects"],
  homeportals: ["Zillow u otro portal", "Zillow or another portal"],
  signs: ["Letreros en propiedades", "Yard signs"],
  market: ["Amazon, eBay u otros", "Amazon, eBay or similar"],
  companies: ["Empresas que nos compran", "Companies that buy from us"],
  carportals: ["Cars.com, CarGurus u otro portal", "Cars.com, CarGurus or another portal"],
  travelsites: ["Booking, Expedia o Airbnb", "Booking, Expedia or Airbnb"],
  tourapps: ["Viator, Tripadvisor u otra app", "Viator, Tripadvisor or another app"],
  hotels: ["Hoteles que nos recomiendan", "Hotels that recommend us"],
  agencies: ["Agencias de viajes", "Travel agencies"],
  venues: ["Salones y organizadores", "Venues and planners"],
  weddingsites: ["The Knot o WeddingWire", "The Knot or WeddingWire"],
  network: ["LinkedIn o contactos", "LinkedIn or networking"],
  sales: ["Nuestros vendedores", "Our sales team"],
  tradeshows: ["Ferias del sector", "Trade shows"],
  suppliers: ["Directorios de proveedores", "Supplier directories"],
  schools: ["Convenios con escuelas o empresas", "Agreements with schools or companies"],
};

export const INDUSTRIES: Record<string, Industry> = {
  food: {
    name: ["Restaurante", "Restaurant"],
    keywords:
      "comida food taqueria tacos pizzeria pizza cocina marisqueria mariscos seafood sushi hamburguesas burgers alitas wings comedor diner buffet parrilla grill steakhouse",
    social: ["instagram", "tiktok", "facebook"],
    listings: ["yelp", "tripadvisor", "opentable", "doordash", "ubereats", "grubhub"],
    sources: ["walk", "ref", "google", "social", "delivery", "ads"],
    goals: [
      ["slow", "Llenar los días y horas flojas", "Fill slow days and hours"],
      ["book", "Más reservaciones", "More reservations"],
      [
        "direct",
        "Más pedidos directos, sin comisión de apps",
        "More direct orders, without app fees",
      ],
      ["group", "Más eventos y grupos grandes", "More events and large parties"],
      ["back", "Que los clientes regresen más seguido", "Get guests back more often"],
      ["open", "Abrir otro restaurante", "Open another restaurant"],
    ],
    load: {
      question: [
        "En una semana normal, ¿qué tan lleno está el restaurante?",
        "In a normal week, how full is the restaurant?",
      ],
      each: [
        "En una semana normal, ¿qué tan lleno está cada restaurante?",
        "In a normal week, how full is each restaurant?",
      ],
      hint: [
        "100% es lleno a todas las horas que abren.",
        "100% means full every hour you're open.",
      ],
    },
    places: ["¿Tienen más de un restaurante?", "Do you have more than one restaurant?"],
    example: ["Ej. cenas, eventos, catering", "E.g. dinners, events, catering"],
    unit: ["comensales", "guests"],
  },
  cafe: {
    name: ["Café, panadería o postres", "Café, bakery or desserts"],
    keywords:
      "cafeteria coffee cafe panaderia bakery pasteleria pasteles cakes reposteria donas donuts heladeria helados ice cream nieves paleteria juice jugos smoothies te tea",
    social: ["instagram", "tiktok", "facebook"],
    listings: ["yelp", "tripadvisor", "doordash", "ubereats", "grubhub"],
    sources: ["walk", "ref", "google", "social", "delivery"],
    goals: [
      ["slow", "Más gente en las horas flojas", "More people during slow hours"],
      ["ticket", "Que cada cliente compre algo más", "Get each customer to buy a little more"],
      ["back", "Que los clientes vengan más seguido", "Get customers to come in more often"],
      ["direct", "Más pedidos para recoger o a domicilio", "More pickup and delivery orders"],
      ["group", "Vender a oficinas y para eventos", "Sell to offices and events"],
      ["open", "Abrir otro local", "Open another location"],
    ],
    load: {
      question: [
        "En un día normal, ¿qué tan lleno está el local?",
        "On a normal day, how busy is the shop?",
      ],
      each: [
        "En un día normal, ¿qué tan lleno está cada local?",
        "On a normal day, how busy is each shop?",
      ],
      hint: [
        "100% es lleno desde que abren hasta que cierran.",
        "100% means busy from open to close.",
      ],
    },
    places: ["¿Tienen más de un local?", "Do you have more than one shop?"],
    example: ["Ej. desayunos, pasteles, café en grano", "E.g. breakfast, cakes, coffee beans"],
    unit: ["clientes", "customers"],
  },
  bar: {
    name: ["Bar o cervecería", "Bar or brewery"],
    keywords:
      "cantina cerveceria brewery pub cocteles cocktails antro club nightclub lounge vinos wine",
    social: ["instagram", "tiktok", "facebook"],
    listings: ["yelp", "tripadvisor", "eventbrite"],
    sources: ["walk", "ref", "google", "social", "ads"],
    goals: [
      ["slow", "Llenar las noches entre semana", "Fill weeknights"],
      ["nights", "Llenar noches de música o eventos", "Fill music and event nights"],
      ["group", "Más fiestas privadas y grupos", "More private parties and groups"],
      ["ticket", "Que cada mesa consuma más", "Raise the average tab"],
      ["back", "Que los clientes regresen más seguido", "Get guests back more often"],
      ["open", "Abrir otro lugar", "Open another place"],
    ],
    load: {
      question: [
        "En una semana normal, ¿qué tan lleno está el lugar?",
        "In a normal week, how full is the place?",
      ],
      each: [
        "En una semana normal, ¿qué tan lleno está cada lugar?",
        "In a normal week, how full is each place?",
      ],
      hint: [
        "100% es lleno todas las noches que abren.",
        "100% means full every night you're open.",
      ],
    },
    places: ["¿Tienen más de un lugar?", "Do you have more than one place?"],
    example: ["Ej. noches de música, fiestas privadas", "E.g. live music nights, private parties"],
    unit: ["clientes", "guests"],
  },
  truck: {
    name: ["Food truck o catering", "Food truck or catering"],
    keywords: "camion comida food tacos trailer puesto stand banquetes catering",
    social: ["instagram", "tiktok", "facebook"],
    listings: ["yelp", "roaminghunger", "doordash", "ubereats", "ezcater"],
    sources: ["street", "fairs", "social", "ref", "google", "delivery"],
    goals: [
      ["group", "Conseguir más eventos y catering", "Book more events and catering"],
      ["find", "Que la gente sepa dónde estamos", "Let people know where we are"],
      ["direct", "Más pedidos por adelantado", "More advance orders"],
      ["slow", "Vender más en los días flojos", "Sell more on slow days"],
      ["back", "Que los clientes nos busquen otra vez", "Get customers to come find us again"],
      ["open", "Abrir otro truck o un local", "Open another truck or a storefront"],
    ],
    load: {
      question: [
        "En un día normal, ¿cuánto de lo que preparan se vende?",
        "On a normal day, how much of what you prep do you sell?",
      ],
      each: [
        "En un día normal, ¿cuánto vende cada uno de lo que prepara?",
        "On a normal day, how much of its prep does each one sell?",
      ],
      hint: ["100% es que se acaba todo.", "100% means you sell out."],
    },
    places: [
      "¿Tienen más de un food truck o cocina?",
      "Do you have more than one truck or kitchen?",
    ],
    example: ["Ej. catering, combos, eventos", "E.g. catering, combos, events"],
    unit: ["clientes", "customers"],
  },
  grocery: {
    name: ["Abarrotes, supermercado o licorería", "Grocery, market or liquor store"],
    keywords:
      "grocery supermercado supermarket minisuper carniceria butcher meat licoreria liquor fruteria produce conveniencia convenience deli tienda store",
    social: ["facebook", "instagram", "tiktok"],
    listings: ["yelp", "instacart", "doordash", "ubereats"],
    sources: ["walk", "ref", "google", "social", "delivery", "ads"],
    goals: [
      ["visits", "Que entre más gente a la tienda", "Bring more people into the store"],
      ["ticket", "Que cada cliente se lleve más", "Get each customer to buy more"],
      ["back", "Que compren aquí cada semana", "Get them shopping here every week"],
      ["direct", "Vender a domicilio o para recoger", "Sell for delivery or pickup"],
      ["promo", "Que se enteren de las ofertas", "Get the word out about our deals"],
      ["open", "Abrir otra tienda", "Open another store"],
    ],
    load: {
      question: [
        "Comparado con su mejor mes, ¿cómo va un mes normal?",
        "Compared with your best month, how is a normal month?",
      ],
      each: [
        "Comparado con su mejor mes, ¿cómo va cada tienda?",
        "Compared with its best month, how is each store doing?",
      ],
      hint: [
        "100% es vender igual que en su mejor mes.",
        "100% means selling as much as in your best month.",
      ],
      best: true,
    },
    places: ["¿Tienen más de una tienda?", "Do you have more than one store?"],
    example: ["Ej. carnes, comida preparada, ofertas", "E.g. meats, prepared food, weekly deals"],
    unit: ["clientes", "customers"],
  },
  dispensary: {
    name: ["Dispensario", "Dispensary"],
    keywords: "cannabis marihuana marijuana weed cbd hemp",
    social: ["instagram", "x", "facebook"],
    listings: ["weedmaps", "leafly", "yelp"],
    sources: ["walk", "ref", "google", "menus", "repeat", "social"],
    goals: [
      ["visits", "Más visitas a la tienda", "More store visits"],
      ["direct", "Más pedidos en línea para recoger", "More online orders for pickup"],
      ["back", "Que los clientes regresen", "Get customers to come back"],
      ["ticket", "Que cada visita compre más", "Raise the average purchase"],
      ["brand", "Distinguirnos de otros dispensarios", "Stand out from other dispensaries"],
      ["open", "Abrir otra tienda", "Open another store"],
    ],
    load: {
      question: [
        "En un día normal, ¿qué tan ocupada está la tienda?",
        "On a normal day, how busy is the store?",
      ],
      each: [
        "En un día normal, ¿qué tan ocupada está cada tienda?",
        "On a normal day, how busy is each store?",
      ],
      hint: [
        "100% es que ya no podrían atender a nadie más.",
        "100% means you couldn't serve anyone else.",
      ],
    },
    places: ["¿Tienen más de una tienda?", "Do you have more than one store?"],
    example: ["Ej. una categoría o marca", "E.g. a category or brand"],
    unit: ["clientes", "customers"],
  },
  health: {
    name: ["Clínica, consultorio o dentista", "Clinic, doctor's office or dentist"],
    keywords:
      "salud health medico doctor dental ortodoncia orthodontist hospital terapia therapy fisioterapia psicologo psychologist quiropractico chiropractor veterinaria vet optica optometrist dermatologia medical medspa estetica",
    social: ["instagram", "facebook", "youtube"],
    listings: ["healthgrades", "zocdoc", "webmd", "realself", "yelp"],
    sources: ["ref", "google", "insurers", "social", "walk", "ads"],
    goals: [
      ["new", "Más pacientes nuevos", "More new patients"],
      ["slow", "Llenar los huecos de la agenda", "Fill gaps in the schedule"],
      ["focus", "Más pacientes para un tratamiento", "More patients for a specific treatment"],
      ["noshow", "Que menos pacientes falten a su cita", "Fewer missed appointments"],
      ["back", "Que los pacientes regresen", "Get patients to come back"],
      ["open", "Abrir otro consultorio", "Open another office"],
    ],
    load: {
      question: [
        "En una semana normal, ¿qué tan llena está la agenda?",
        "In a normal week, how full is your schedule?",
      ],
      each: [
        "En una semana normal, ¿qué tan llena está la agenda de cada consultorio?",
        "In a normal week, how full is the schedule at each office?",
      ],
      hint: [
        "100% es que ya no cabe ni una cita más.",
        "100% means there's no room for another appointment.",
      ],
    },
    places: ["¿Tienen más de un consultorio?", "Do you have more than one office?"],
    example: ["Ej. implantes, limpiezas, consultas", "E.g. implants, cleanings, checkups"],
    unit: ["pacientes", "patients"],
  },
  beauty: {
    name: ["Belleza, barbería o spa", "Beauty, barbershop or spa"],
    keywords:
      "salon estetica peluqueria hair cabello unas nails manicure barbero barber maquillaje makeup pestanas lashes tatuajes tattoo masajes massage",
    social: ["instagram", "tiktok", "facebook"],
    listings: ["booksy", "fresha", "vagaro", "styleseat", "yelp"],
    sources: ["ref", "social", "google", "salonapps", "walk", "ads"],
    goals: [
      ["slow", "Llenar los huecos de la agenda", "Fill gaps in the schedule"],
      ["new", "Más clientes nuevos", "More new clients"],
      ["back", "Que agenden su siguiente cita", "Get clients to rebook"],
      ["ticket", "Vender servicios de mayor precio", "Sell higher-priced services"],
      ["noshow", "Que menos clientes falten a su cita", "Fewer missed appointments"],
      ["open", "Abrir otra ubicación", "Open another location"],
    ],
    load: {
      question: [
        "En una semana normal, ¿qué tan llena está la agenda?",
        "In a normal week, how full is your schedule?",
      ],
      each: [
        "En una semana normal, ¿qué tan llena está la agenda de cada lugar?",
        "In a normal week, how full is the schedule at each location?",
      ],
      hint: [
        "100% es que ya no cabe ni una cita más.",
        "100% means there's no room for another appointment.",
      ],
    },
    places: ["¿Tienen más de una ubicación?", "Do you have more than one location?"],
    example: ["Ej. color, cortes, faciales", "E.g. color, haircuts, facials"],
    unit: ["clientes", "clients"],
  },
  fitness: {
    name: ["Gimnasio o deporte", "Gym or fitness"],
    keywords:
      "gym crossfit yoga pilates entrenador trainer box boxeo boxing artes marciales martial arts sports danza dance",
    social: ["instagram", "tiktok", "youtube"],
    listings: ["classpass", "mindbody", "yelp"],
    sources: ["ref", "walk", "social", "google", "fitapps", "ads"],
    goals: [
      ["new", "Más inscripciones", "More sign-ups"],
      ["back", "Que menos gente cancele", "Fewer cancellations"],
      ["slow", "Llenar las clases con lugares libres", "Fill classes with open spots"],
      ["ticket", "Vender entrenamiento personal o programas", "Sell personal training or programs"],
      ["open", "Abrir otra ubicación", "Open another location"],
    ],
    load: {
      question: [
        "En una semana normal, ¿qué tan llenos están?",
        "In a normal week, how full are you?",
      ],
      each: [
        "En una semana normal, ¿qué tan lleno está cada lugar?",
        "In a normal week, how full is each location?",
      ],
      hint: [
        "100% es cupo completo en todos los horarios.",
        "100% means every time slot is at capacity.",
      ],
    },
    places: ["¿Tienen más de una ubicación?", "Do you have more than one location?"],
    example: [
      "Ej. membresías, clases, entrenamiento personal",
      "E.g. memberships, classes, personal training",
    ],
    unit: ["asistentes", "visitors"],
  },
  contractor: {
    name: ["Construcción o remodelación", "Construction or remodeling"],
    keywords:
      "contratista contractor constructora plomero plomeria plumber plumbing electricista electrician techos roofing roofer pintor pintura painting pisos flooring carpintero carpinteria carpentry hvac aire acondicionado albanil concreto concrete cocinas kitchens ventanas windows",
    social: ["facebook", "instagram", "nextdoor"],
    listings: ["angi", "houzz", "thumbtack", "bbb", "yelp"],
    sources: ["ref", "google", "repeat", "trades", "builders", "social"],
    goals: [
      ["leads", "Más gente pidiendo cotización", "More people asking for quotes"],
      ["ticket", "Proyectos más grandes o mejor pagados", "Bigger or better-paying projects"],
      ["close", "Cerrar más de lo que cotizamos", "Win more of the quotes we send"],
      ["slow", "Tener trabajo estable todo el año", "Steady work all year"],
      ["brand", "Mostrar mejor nuestros trabajos", "Show off our work better"],
      ["auto", "Cotizar más rápido", "Send quotes faster"],
    ],
    load: {
      question: [
        "Del trabajo que podrían hacer al mes, ¿cuánto ya tienen?",
        "Of the work you could take on each month, how much do you have?",
      ],
      each: [
        "Del trabajo que podría hacer al mes, ¿cuánto ya tiene cada equipo?",
        "Of the work it could take on each month, how much does each crew have?",
      ],
      hint: [
        "100% es que tendrían que rechazar trabajo.",
        "100% means you'd have to turn work down.",
      ],
    },
    places: [
      "¿Tienen más de una oficina o cuadrilla?",
      "Do you have more than one office or crew?",
    ],
    example: ["Ej. cocinas, techos, baños", "E.g. kitchens, roofs, bathrooms"],
    unit: ["proyectos", "projects"],
    highTicket: true,
  },
  home: {
    name: ["Limpieza, jardinería o mantenimiento", "Cleaning, landscaping or maintenance"],
    keywords:
      "limpieza cleaning maids jardineria landscaping lawn jardinero handyman mantenimiento maintenance plagas pest control mudanzas moving albercas pool nieve snow removal",
    social: ["facebook", "nextdoor", "instagram"],
    listings: ["angi", "thumbtack", "yelp", "bbb"],
    sources: ["ref", "google", "repeat", "trades", "social", "ads"],
    goals: [
      ["leads", "Más gente pidiendo cotización", "More people asking for quotes"],
      ["back", "Más clientes fijos cada semana o mes", "More weekly or monthly clients"],
      ["focus", "Conseguir contratos con empresas", "Win contracts with businesses"],
      ["slow", "Llenar los días libres", "Fill open days"],
      ["auto", "Contestar y cotizar más rápido", "Reply and quote faster"],
    ],
    load: {
      question: [
        "En una semana normal, ¿qué tan llena está la agenda?",
        "In a normal week, how full is your schedule?",
      ],
      each: [
        "En una semana normal, ¿qué tan llena está la agenda de cada equipo?",
        "In a normal week, how full is each crew's schedule?",
      ],
      hint: [
        "100% es que ya no cabe otro servicio.",
        "100% means there's no room for another job.",
      ],
    },
    places: ["¿Tienen más de una oficina o equipo?", "Do you have more than one office or crew?"],
    example: ["Ej. limpieza semanal, oficinas, jardines", "E.g. weekly cleaning, offices, lawns"],
    unit: ["clientes", "customers"],
  },
  realestate: {
    name: ["Bienes raíces", "Real estate"],
    keywords:
      "inmobiliaria venta casas houses homes departamentos apartments propiedades property realtor broker renta rentals desarrolladora developer",
    social: ["instagram", "facebook", "youtube"],
    listings: ["zillow", "realtor", "homes", "redfin"],
    sources: ["ref", "homeportals", "social", "google", "signs", "ads"],
    goals: [
      ["stock", "Conseguir más propiedades para vender o rentar", "Get more listings"],
      ["leads", "Más compradores o inquilinos interesados", "More interested buyers or renters"],
      ["close", "Dar mejor seguimiento y cerrar más", "Follow up better and close more"],
      ["brand", "Ser más conocidos en nuestra zona", "Be better known in our area"],
      ["auto", "Ahorrar tiempo contestando preguntas", "Save time answering questions"],
    ],
    load: {
      question: [
        "Comparado con su mejor mes, ¿cómo va un mes normal?",
        "Compared with your best month, how is a normal month?",
      ],
      each: [
        "Comparado con su mejor mes, ¿cómo va cada oficina?",
        "Compared with its best month, how is each office doing?",
      ],
      hint: [
        "100% es cerrar igual que en su mejor mes.",
        "100% means closing as much as in your best month.",
      ],
      best: true,
    },
    places: ["¿Tienen más de una oficina?", "Do you have more than one office?"],
    example: ["Ej. casas en venta, rentas, terrenos", "E.g. homes for sale, rentals, land"],
    unit: ["operaciones", "deals"],
    highTicket: true,
  },
  tech: {
    name: ["Computadoras, celulares o electrónica", "Computers, phones or electronics"],
    keywords:
      "laptops tienda store shop reparacion repair celular phone computer tablets consolas gaming electronica",
    social: ["facebook", "instagram", "youtube"],
    listings: ["merchant", "amazon", "ebay", "walmart", "backmarket", "yelp"],
    sources: ["walk", "google", "ref", "market", "companies", "social"],
    goals: [
      ["visits", "Que entre más gente a la tienda", "Bring more people into the store"],
      ["online", "Vender más en línea", "Sell more online"],
      ["focus", "Más reparaciones y servicio", "More repairs and service"],
      ["stock", "Mover inventario detenido", "Move slow inventory"],
      ["b2b", "Vender a empresas y escuelas", "Sell to businesses and schools"],
      ["open", "Abrir otra tienda", "Open another store"],
    ],
    load: {
      question: [
        "Comparado con su mejor mes, ¿cómo va un mes normal?",
        "Compared with your best month, how is a normal month?",
      ],
      each: [
        "Comparado con su mejor mes, ¿cómo va cada tienda?",
        "Compared with its best month, how is each store doing?",
      ],
      hint: [
        "100% es vender igual que en su mejor mes.",
        "100% means selling as much as in your best month.",
      ],
      best: true,
    },
    places: ["¿Tienen más de una tienda?", "Do you have more than one store?"],
    example: ["Ej. laptops, reparaciones, accesorios", "E.g. laptops, repairs, accessories"],
    unit: ["clientes", "customers"],
  },
  retail: {
    name: ["Tienda o boutique", "Store or boutique"],
    keywords:
      "comercio retail shop ropa clothing zapatos shoes zapateria joyeria jewelry muebles furniture floreria flores florist flowers regalos gifts juguetes toys ferreteria hardware mascotas pets libreria bookstore farmacia pharmacy",
    social: ["instagram", "facebook", "tiktok"],
    listings: ["merchant", "amazon", "etsy", "ebay", "walmart", "yelp"],
    sources: ["walk", "social", "google", "ref", "market", "ads"],
    goals: [
      ["visits", "Que entre más gente a la tienda", "Bring more people into the store"],
      ["online", "Vender más en línea", "Sell more online"],
      ["ticket", "Que cada cliente se lleve más", "Get each customer to buy more"],
      ["stock", "Mover inventario detenido", "Move slow inventory"],
      ["back", "Que los clientes regresen", "Get customers to come back"],
      ["open", "Abrir otra tienda", "Open another store"],
    ],
    load: {
      question: [
        "Comparado con su mejor mes, ¿cómo va un mes normal?",
        "Compared with your best month, how is a normal month?",
      ],
      each: [
        "Comparado con su mejor mes, ¿cómo va cada tienda?",
        "Compared with its best month, how is each store doing?",
      ],
      hint: [
        "100% es vender igual que en su mejor mes.",
        "100% means selling as much as in your best month.",
      ],
      best: true,
    },
    places: ["¿Tienen más de una tienda?", "Do you have more than one store?"],
    example: ["Ej. una línea, temporada o marca", "E.g. a line, season or brand"],
    unit: ["clientes", "customers"],
  },
  auto: {
    name: ["Taller, llantas o refacciones", "Auto repair, tires or parts"],
    keywords:
      "carros autos cars mecanico mechanic llantera tires lavado wash detailing hojalateria body shop motos motorcycles camiones trucks parts",
    social: ["facebook", "instagram", "youtube"],
    listings: ["yelp", "repairpal", "carfax"],
    sources: ["ref", "google", "walk", "repeat", "social", "ads"],
    goals: [
      ["slow", "Llenar los días flojos", "Fill slow days"],
      ["new", "Más clientes nuevos", "More new customers"],
      ["back", "Que regresen a su siguiente servicio", "Get them back for their next service"],
      ["focus", "Vender más de un servicio en especial", "Sell more of a specific service"],
      ["b2b", "Conseguir flotillas y empresas", "Win fleets and businesses"],
      ["open", "Abrir otra ubicación", "Open another location"],
    ],
    load: {
      question: [
        "En una semana normal, ¿qué tan ocupados están?",
        "In a normal week, how busy are you?",
      ],
      each: [
        "En una semana normal, ¿qué tan ocupado está cada lugar?",
        "In a normal week, how busy is each location?",
      ],
      hint: ["100% es que ya no cabe otro auto.", "100% means you couldn't fit another car."],
    },
    places: ["¿Tienen más de una ubicación?", "Do you have more than one location?"],
    example: ["Ej. frenos, llantas, pintura", "E.g. brakes, tires, paint"],
    unit: ["autos", "cars"],
  },
  dealer: {
    name: ["Venta de autos", "Car dealership"],
    keywords:
      "autos carros cars usados used seminuevos dealer agencia concesionario lote motos motorcycles camiones trucks",
    social: ["facebook", "instagram", "youtube"],
    listings: ["cargurus", "carscom", "autotrader", "carfax"],
    sources: ["carportals", "ref", "walk", "google", "social", "ads"],
    goals: [
      ["leads", "Más compradores interesados", "More interested buyers"],
      ["stock", "Mover autos que llevan tiempo", "Move cars that have been sitting"],
      ["close", "Dar mejor seguimiento y cerrar más", "Follow up better and close more"],
      ["back", "Que regresen o nos recomienden", "Get repeat buyers and referrals"],
      ["brand", "Que confíen más en nosotros", "Build more trust"],
      ["open", "Abrir otra agencia", "Open another lot"],
    ],
    load: {
      question: [
        "Comparado con su mejor mes, ¿cómo va un mes normal?",
        "Compared with your best month, how is a normal month?",
      ],
      each: [
        "Comparado con su mejor mes, ¿cómo va cada agencia?",
        "Compared with its best month, how is each lot doing?",
      ],
      hint: [
        "100% es vender igual que en su mejor mes.",
        "100% means selling as much as in your best month.",
      ],
      best: true,
    },
    places: ["¿Tienen más de una agencia o lote?", "Do you have more than one lot?"],
    example: ["Ej. camionetas, autos usados", "E.g. pickups, used cars"],
    unit: ["ventas", "sales"],
    highTicket: true,
  },
  hotel: {
    name: ["Hotel o renta vacacional", "Hotel or vacation rental"],
    keywords: "hostal hostel airbnb motel cabanas cabins resort bnb hospedaje lodging",
    social: ["instagram", "facebook", "tiktok"],
    listings: ["booking", "expedia", "airbnb", "vrbo", "tripadvisor"],
    sources: ["travelsites", "google", "ref", "repeat", "social", "agencies"],
    goals: [
      [
        "direct",
        "Más reservas directas, sin comisión",
        "More direct bookings, without commissions",
      ],
      ["slow", "Llenar temporada baja y entre semana", "Fill low season and weekdays"],
      ["ticket", "Subir la tarifa por noche", "Raise the nightly rate"],
      ["reviews", "Tener mejores reseñas", "Get better reviews"],
      ["group", "Más grupos y eventos", "More groups and events"],
      ["back", "Que los huéspedes regresen", "Get guests to return"],
    ],
    load: {
      question: [
        "En un mes normal, ¿qué ocupación tienen?",
        "In a normal month, what's your occupancy?",
      ],
      each: [
        "En un mes normal, ¿qué ocupación tiene cada propiedad?",
        "In a normal month, what's each property's occupancy?",
      ],
      hint: ["100% es lleno todas las noches.", "100% means full every night."],
    },
    places: ["¿Tienen más de una propiedad?", "Do you have more than one property?"],
    example: ["Ej. suites, fines de semana, bodas", "E.g. suites, weekends, weddings"],
    unit: ["reservaciones", "bookings"],
  },
  tours: {
    name: ["Tours o agencia de viajes", "Tours or travel agency"],
    keywords:
      "viajes turismo travel excursiones paseos charters barco boat pesca fishing guia guide transporte shuttle",
    social: ["instagram", "facebook", "tiktok"],
    listings: ["tripadvisor", "viator", "getyourguide", "expedia"],
    sources: ["tourapps", "hotels", "google", "ref", "social", "ads"],
    goals: [
      [
        "direct",
        "Más reservas directas, sin comisión",
        "More direct bookings, without commissions",
      ],
      ["slow", "Llenar las salidas con lugares libres", "Fill departures with open seats"],
      ["group", "Más grupos y salidas privadas", "More groups and private trips"],
      ["ticket", "Vender paquetes de mayor valor", "Sell higher-value packages"],
      ["reviews", "Tener más y mejores reseñas", "Get more and better reviews"],
      ["low", "Vender en temporada baja", "Sell in low season"],
    ],
    load: {
      question: [
        "De los lugares que ofrecen al mes, ¿cuántos venden?",
        "Of the spots you offer each month, how many do you sell?",
      ],
      each: [
        "De los lugares que ofrece al mes, ¿cuántos vende cada oficina?",
        "Of the spots it offers each month, how many does each office sell?",
      ],
      hint: ["100% es vender todas las salidas.", "100% means every trip sells out."],
    },
    places: ["¿Operan desde más de un lugar?", "Do you operate from more than one place?"],
    example: ["Ej. tours privados, paquetes, grupos", "E.g. private tours, packages, groups"],
    unit: ["clientes", "customers"],
  },
  events: {
    name: ["Eventos o bodas", "Events or weddings"],
    keywords:
      "salon venue fiestas party banquetes fotografo fotografia photographer photography dj musica music planner quinceaneras decoracion rentals",
    social: ["instagram", "pinterest", "tiktok"],
    listings: ["theknot", "weddingwire", "eventbrite", "thumbtack", "yelp"],
    sources: ["ref", "venues", "social", "google", "weddingsites", "ads"],
    goals: [
      ["leads", "Más gente preguntando por su fecha", "More people asking about dates"],
      ["slow", "Llenar fechas y temporadas libres", "Fill open dates and seasons"],
      ["ticket", "Eventos más grandes o mejor pagados", "Bigger or better-paying events"],
      ["close", "Cerrar más de lo que cotizamos", "Win more of the quotes we send"],
      ["brand", "Mostrar mejor nuestro trabajo", "Show off our work better"],
    ],
    load: {
      question: [
        "De las fechas que podrían atender al mes, ¿cuántas venden?",
        "Of the dates you could take each month, how many do you book?",
      ],
      each: [
        "De las fechas que podría atender al mes, ¿cuántas vende cada uno?",
        "Of the dates it could take each month, how many does each one book?",
      ],
      hint: ["100% es no tener ni una fecha libre.", "100% means no open dates left."],
    },
    places: ["¿Tienen más de un salón o equipo?", "Do you have more than one venue or team?"],
    example: ["Ej. bodas, XV años, corporativos", "E.g. weddings, quinceañeras, corporate"],
    unit: ["eventos", "events"],
    highTicket: true,
  },
  pro: {
    name: ["Servicios profesionales", "Professional services"],
    keywords:
      "abogado lawyer attorney legal law contador contabilidad accountant accounting taxes impuestos seguros insurance consultoria consulting consultor arquitecto architect marketing agencia agency finanzas finance software inmigracion immigration notario notary",
    social: ["linkedin", "facebook", "instagram"],
    listings: ["bbb", "clutch", "avvo", "yelp"],
    sources: ["ref", "google", "network", "repeat", "social", "ads"],
    goals: [
      ["leads", "Más personas pidiendo informes", "More people reaching out"],
      ["ticket", "Atraer clientes de mayor valor", "Attract higher-value clients"],
      ["brand", "Que nos vean como expertos", "Be seen as the experts"],
      ["close", "Cerrar más propuestas", "Close more proposals"],
      ["back", "Más trabajo de los clientes actuales", "More work from current clients"],
      ["auto", "Menos tiempo en tareas repetitivas", "Less time on repetitive tasks"],
    ],
    load: {
      question: [
        "De los clientes que podrían atender, ¿cuántos tienen?",
        "Of the clients you could handle, how many do you have?",
      ],
      each: [
        "De los clientes que podría atender, ¿cuántos tiene cada oficina?",
        "Of the clients it could handle, how many does each office have?",
      ],
      hint: ["100% es que no podrían tomar uno más.", "100% means you couldn't take on one more."],
    },
    places: ["¿Tienen más de una oficina?", "Do you have more than one office?"],
    example: ["Ej. impuestos, asesoría, trámites", "E.g. taxes, consulting, filings"],
    unit: ["clientes nuevos", "new clients"],
    highTicket: true,
  },
  industry: {
    name: ["Industria, mayoreo o distribución", "Industry, wholesale or distribution"],
    keywords:
      "fabrica factory manufactura manufacturing mayorista distribuidor distributor bodega warehouse logistica logistics transporte trucking importacion import export empaque packaging",
    social: ["linkedin", "youtube", "facebook"],
    listings: ["thomasnet", "alibaba", "bbb"],
    sources: ["sales", "ref", "repeat", "tradeshows", "google", "suppliers"],
    goals: [
      ["leads", "Conseguir más compradores o distribuidores", "Find more buyers or distributors"],
      ["ticket", "Ganar cuentas más grandes", "Win bigger accounts"],
      ["open", "Entrar a otra zona o mercado", "Enter another area or market"],
      ["online", "Recibir pedidos en línea", "Take orders online"],
      ["auto", "Ordenar pedidos y seguimiento", "Organize orders and follow-up"],
    ],
    load: {
      question: [
        "¿A qué porcentaje de su capacidad están trabajando?",
        "What percentage of your capacity are you running at?",
      ],
      each: [
        "¿A qué porcentaje de su capacidad trabaja cada planta o bodega?",
        "What percentage of capacity is each plant or warehouse running at?",
      ],
      hint: [
        "100% es que no podrían surtir un pedido más.",
        "100% means you couldn't fill one more order.",
      ],
    },
    places: [
      "¿Tienen más de una planta o bodega?",
      "Do you have more than one plant or warehouse?",
    ],
    example: ["Ej. su línea con mejor margen", "E.g. your best-margin line"],
    unit: ["pedidos", "orders"],
    highTicket: true,
  },
  edu: {
    name: ["Escuela, guardería o cursos", "School, daycare or courses"],
    keywords:
      "educacion education academia academy colegio universidad college daycare preescolar preschool clases classes idiomas languages tutor tutoring capacitacion training",
    social: ["instagram", "facebook", "youtube"],
    listings: ["yelp", "niche", "eventbrite"],
    sources: ["ref", "google", "social", "walk", "schools", "ads"],
    goals: [
      ["new", "Más inscripciones", "More enrollments"],
      ["slow", "Llenar los grupos con lugares libres", "Fill groups with open spots"],
      [
        "back",
        "Que los alumnos sigan al siguiente nivel",
        "Get students to continue to the next level",
      ],
      ["online", "Vender cursos en línea", "Sell online courses"],
      ["brand", "Ser más conocidos en la zona", "Be better known in the area"],
      ["open", "Abrir otro plantel", "Open another campus"],
    ],
    load: {
      question: [
        "De los lugares que tienen, ¿cuántos están ocupados?",
        "Of the spots you have, how many are filled?",
      ],
      each: [
        "De los lugares que tiene, ¿cuántos están ocupados en cada plantel?",
        "Of its spots, how many are filled at each campus?",
      ],
      hint: ["100% es todos los grupos llenos.", "100% means every group is full."],
    },
    places: ["¿Tienen más de un plantel?", "Do you have more than one campus?"],
    example: ["Ej. inglés, cursos de verano", "E.g. English classes, summer courses"],
    unit: ["alumnos", "students"],
  },
  other: {
    name: ["Otro", "Other"],
    keywords: "",
    social: [],
    listings: ["yelp", "bbb"],
    sources: ["ref", "google", "social", "walk", "repeat", "ads"],
    goals: [
      ["new", "Más clientes nuevos", "More new customers"],
      ["slow", "Vender más en los días flojos", "Sell more on slow days"],
      ["ticket", "Vender más a cada cliente", "Sell more to each customer"],
      ["back", "Que los clientes regresen", "Get customers to come back"],
      ["brand", "Ser más conocidos", "Be better known"],
      ["auto", "Ahorrar tiempo", "Save time"],
    ],
    load: {
      question: [
        "¿A qué porcentaje de su capacidad están vendiendo hoy?",
        "At what percentage of capacity are you selling today?",
      ],
      each: [
        "¿A qué capacidad está vendiendo cada ubicación?",
        "At what capacity is each location selling?",
      ],
      hint: [
        "100% es que ya no podrían atender a nadie más.",
        "100% means you couldn't serve anyone else.",
      ],
    },
    places: ["¿Tienen más de una ubicación?", "Do you have more than one location?"],
    example: ["Ej. su servicio más rentable", "E.g. your most profitable service"],
    unit: ["clientes", "customers"],
  },
};

/** Giros que se comparan con su mejor mes en lugar de con su capacidad. */
export const BEST_MONTH: readonly string[] = Object.keys(INDUSTRIES).filter(
  (id) => INDUSTRIES[id].load.best,
);

const words = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
const FILLER = /^(de|del|la|el|los|las|y|o|en|para|a|and|the|of|for|or|mi|un|una|my)$/;
/** Palabras que por sí solas no dicen el giro: "tienda de laptops" se busca por "laptops". */
const GENERIC =
  /^(tiendas?|stores?|shops?|negocio|business|servicios?|services?|empresa|company|local|ventas?|casas?|houses?|homes?)$/;

/**
 * Giros que coinciden con lo que la persona escribió ("taquería", "nail salon").
 * Primero los que tienen la palabra exacta.
 */
export function searchIndustries(text: string): string[] {
  const all = words(text).filter((w) => !FILLER.test(w));
  const specific = all.filter((w) => !GENERIC.test(w));
  const typed = (specific.length ? specific : all).map((w) =>
    w.length > 4 ? w.replace(/s$/, "") : w,
  );
  if (!typed.length) return [];
  return Object.entries(INDUSTRIES)
    .filter(([id]) => id !== "other")
    .map(([id, i]) => {
      const known = words(`${i.name.join(" ")} ${i.keywords}`);
      const found = typed.every((t) => known.some((k) => k.startsWith(t)));
      const exact = typed.filter((t) => known.includes(t) || known.includes(`${t}s`)).length;
      return { id, found, exact };
    })
    .filter((m) => m.found)
    .sort((x, y) => y.exact - x.exact)
    .map((m) => m.id);
}
