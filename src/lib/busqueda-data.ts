import type { LocalPage } from "./local-data";

/**
 * Aerial search support for families. This is not a sales page and it is not
 * written like one: the people who land here are living the worst week of
 * their lives. Plain words, no urgency tricks, no promises of results, and
 * the limits stated as clearly as the service.
 *
 * Scope is accidents at sea, on the coast and in the mountains. Cases that
 * may involve a crime belong to the Fiscalía and the state search commission,
 * and the page says so.
 */
export const BUSQUEDA_DRON: LocalPage = {
  path: "/busqueda-con-dron",
  city: "Baja California",
  service: "Drone search support",
  serviceEs: "Búsqueda con dron",
  h1: "Drone search support on the Baja California coast",
  h1Es: "Búsqueda con dron en la costa de Baja California",
  kicker: "Ensenada, Rosarito, Tijuana and San Quintín",
  kickerEs: "Ensenada, Rosarito, Tijuana y San Quintín",
  intro:
    "Aerial support for families looking for someone missing at sea, on the coast or in the mountains. We fly in coordination with the fire department, civil protection and lifeguards, and before the first flight you get a written plan of which stretch of coast we cover, in what order and why.",
  introEs:
    "Apoyo aéreo para familias que buscan a una persona desaparecida en el mar, en la costa o en la sierra. Volamos coordinados con Bomberos, Protección Civil y salvavidas, y antes del primer vuelo te entregamos por escrito qué tramo de costa cubrimos, en qué orden y por qué.",
  seoTitle: "Drone Search Support in Baja California | Aphelion",
  seoTitleEs: "Búsqueda con Dron en Baja California | Aphelion",
  seoDescription:
    "Drone search support for families on the Baja California coast: Ensenada, Rosarito, Tijuana and San Quintín. Search plan by zones, coordinated with local authorities. English spoken.",
  seoDescriptionEs:
    "Búsqueda con dron para familias en la costa de Baja California: Ensenada, Rosarito, Tijuana y San Quintín. Plan de búsqueda por zonas, coordinado con las autoridades.",
  serviceType: "Aerial search support",
  contact: {
    whatsappText: "Hello, I need help with a search.",
    whatsappTextEs: "Hola, necesito apoyo para una búsqueda.",
    phone: "+52 646 129 3352",
    quiet: true,
  },
  sections: [
    {
      id: "primero",
      heading: "Before anything else",
      headingEs: "Antes que nada",
      body: [
        "If the person has not been reported yet, call 911 first. The official search is led by the authorities, and everything we do happens alongside it, never instead of it.",
        "If the missing person is a U.S. citizen, also contact the U.S. Consulate General in Tijuana. They can help the family with the report and with the authorities on this side.",
        "If you are reading this from the United States, you can coordinate everything with us in English, by phone or WhatsApp, without being here.",
      ],
      bodyEs: [
        "Si la persona todavía no está reportada, llama primero al 911. La búsqueda oficial la dirigen las autoridades, y todo lo que hacemos nosotros va junto a ella, nunca en su lugar.",
        "Si la persona desaparecida es ciudadana de Estados Unidos, contacten también al Consulado General de Estados Unidos en Tijuana. Pueden apoyar a la familia con el reporte y con las autoridades de este lado.",
        "Si la familia está en Estados Unidos, puede coordinar todo con nosotros en inglés, por teléfono o WhatsApp, sin estar aquí.",
      ],
    },
    {
      id: "para-que-sirve",
      heading: "What a drone adds to a search",
      headingEs: "Qué le aporta un dron a una búsqueda",
      body: [
        "A boat cannot get close to the surf line or the rocks. People on foot cover a few hundred metres an hour and cannot see the base of a cliff. A drone covers both: the surf zone, the rocks at each end of a beach, river and estuary mouths, the foot of the cliffs and kilometres of shoreline in a single morning.",
        "That is the whole point. The drone does not replace the boats, the rescue swimmers or the ground teams. It covers the places they cannot reach, and it does it fast, which matters most in the first days.",
        "The same work applies to a hiker lost in the Sierra de Juárez or San Pedro Mártir, a missing kayak or small boat, or a person last seen walking near the cliffs.",
      ],
      bodyEs: [
        "Una embarcación no puede acercarse a la rompiente ni a las rocas. Una persona a pie avanza unos cientos de metros por hora y no ve el pie de un acantilado. El dron cubre las dos cosas: la zona de olas, las rocas en los extremos de la playa, las desembocaduras de arroyos y esteros, la base de los acantilados y kilómetros de costa en una sola mañana.",
        "Para eso sirve. El dron no sustituye a las lanchas, a los nadadores de rescate ni a los equipos en tierra. Cubre lo que ellos no alcanzan, y lo hace rápido, que es lo que más pesa en los primeros días.",
        "El mismo trabajo aplica para un senderista perdido en la Sierra de Juárez o en San Pedro Mártir, un kayak o una embarcación pequeña desaparecida, o una persona vista por última vez caminando cerca de los acantilados.",
      ],
    },
    {
      id: "como-trabajamos",
      heading: "How we work a search",
      headingEs: "Cómo trabajamos una búsqueda",
      body: [
        "First call. We ask for the exact point where the person was last seen (a pin from a phone is ideal), the time, what they were wearing and its colour, a recent photo, and the name and number of whoever is coordinating the official search, so we can reach them before we fly.",
        "Search plan. We start from that point and work out where the sea is most likely to move things: swell direction, wind, tides and the current that local lifeguards and fishermen report, which is often more reliable than any model near the shore. The coast is split into zones in order of probability, with launch points roughly every kilometre.",
        "Flights. We fly in the windows that give the best visibility, usually low tide, little wind and good light. On every flight there is a pilot and an observer watching the live image, so one person is never flying and searching at the same time.",
        "If something is seen. We record the coordinates, call 911 and the family at once, and keep the drone over the spot until the authorities arrive. Any footage of a finding is shared only with the authorities and the family. We never publish it.",
        "After each session. A short message to the family: what was covered, what was seen, and what comes next.",
      ],
      bodyEs: [
        "La primera llamada. Te pedimos el punto exacto donde se vio a la persona por última vez (una ubicación de celular es lo ideal), la hora, la ropa que llevaba y de qué color, una foto reciente, y el nombre y teléfono de quien coordina la búsqueda oficial, para hablar con esa persona antes de volar.",
        "El plan de búsqueda. Partimos de ese punto y calculamos hacia dónde es más probable que el mar lleve las cosas: dirección del oleaje, viento, mareas y la corriente que reportan los salvavidas y pescadores del lugar, que cerca de la orilla suele ser más confiable que cualquier modelo. Dividimos la costa en zonas por orden de probabilidad, con puntos de despegue más o menos cada kilómetro.",
        "Los vuelos. Volamos en las ventanas que dan mejor visibilidad, normalmente con marea baja, poco viento y buena luz. En cada vuelo hay un piloto y un observador viendo la imagen en vivo, para que nunca sea una sola persona volando y buscando al mismo tiempo.",
        "Si se ve algo. Registramos las coordenadas, llamamos al 911 y a la familia de inmediato, y mantenemos el dron sobre el punto hasta que lleguen las autoridades. Cualquier imagen de un hallazgo se comparte solo con las autoridades y con la familia. Nunca la publicamos.",
        "Después de cada jornada. Un mensaje corto a la familia: qué se cubrió, qué se vio y qué sigue.",
      ],
    },
    {
      id: "limites",
      heading: "What the drone sees and what it does not",
      headingEs: "Lo que el dron ve y lo que no",
      body: [
        "From the air we see the surface, the surf, the rocks and the shoreline. We do not see the bottom in deep or murky water, and no drone does.",
        "Our equipment does not have a thermal camera, so we fly in daylight. If a search needs night flights, we tell you so on the first call and help you find who has that equipment.",
        "Weather decides more than the calendar. Morning fog is common on the Ensenada coast and can cover it for hours, and the wind picks up in the afternoon. We plan around both and tell you the day before what the conditions allow.",
        "And the hardest part to say: a drone improves the odds of finding someone, it does not guarantee it. Anyone who promises a result in a search at sea is not being honest with the family.",
      ],
      bodyEs: [
        "Desde el aire vemos la superficie, las olas, las rocas y la orilla. No vemos el fondo en agua profunda o turbia, y ningún dron lo ve.",
        "Nuestro equipo no tiene cámara térmica, así que volamos de día. Si una búsqueda necesita vuelos de noche, te lo decimos en la primera llamada y te ayudamos a encontrar a quien tenga ese equipo.",
        "El clima decide más que el calendario. En la costa de Ensenada la neblina de la mañana es común y puede cubrirla durante horas, y el viento sube por la tarde. Planeamos alrededor de las dos cosas y te decimos un día antes qué permiten las condiciones.",
        "Y lo más difícil de decir: un dron aumenta las posibilidades de encontrar a alguien, no las garantiza. Quien promete un resultado en una búsqueda en el mar no está siendo honesto con la familia.",
      ],
    },
    {
      id: "embarcaciones-y-helicoptero",
      heading: "Boats, helicopter and current studies",
      headingEs: "Embarcaciones, helicóptero y estudio de corrientes",
      body: [
        "Some searches need more than a drone. We can arrange pangas and larger boats out of Ensenada, a helicopter for wide passes along the coast, and a study of the likely drift based on the sea conditions since the person went missing.",
        "The point is that the family deals with one person instead of five. You get the cost of each part before anything is hired, and nothing is added without your approval.",
        "In November 2026 we coordinated four days of search on the La Misión coast with drones, boats and a helicopter, in support of the fire department and lifeguards. That is the kind of operation this page describes.",
      ],
      bodyEs: [
        "Algunas búsquedas necesitan más que un dron. Podemos coordinar pangas y embarcaciones más grandes desde Ensenada, un helicóptero para recorridos amplios por la costa y un estudio de la deriva probable según las condiciones del mar desde el día de la desaparición.",
        "La idea es que la familia trate con una sola persona y no con cinco. Te damos el costo de cada parte antes de contratar nada, y no se agrega nada sin tu aprobación.",
        "En noviembre de 2026 coordinamos cuatro días de búsqueda en la costa de La Misión con drones, embarcaciones y helicóptero, en apoyo a Bomberos y salvavidas. Ese es el tipo de operación que describe esta página.",
      ],
    },
    {
      id: "zonas",
      heading: "Where we work",
      headingEs: "Dónde trabajamos",
      body: [
        "We are based in Ensenada. We cover the coast from Playas de Tijuana to San Quintín: Rosarito and Puerto Nuevo, La Misión and Alisitos, the Bay of Ensenada, Punta Banda and La Bufadora, and Bahía de San Quintín. In the mountains, the Sierra de Juárez and San Pedro Mártir.",
        "Between Tijuana and La Misión we can usually be on site the same day. San Quintín is about three hours' drive from Ensenada.",
        "Some areas need authorisation to fly, such as the zone around Tijuana airport. We check the exact location before the first flight and coordinate it with whoever leads the search.",
      ],
      bodyEs: [
        "Estamos en Ensenada. Cubrimos la costa desde Playas de Tijuana hasta San Quintín: Rosarito y Puerto Nuevo, La Misión y Alisitos, la Bahía de Ensenada, Punta Banda y La Bufadora, y la Bahía de San Quintín. En la sierra, la Sierra de Juárez y San Pedro Mártir.",
        "Entre Tijuana y La Misión normalmente podemos estar en el lugar el mismo día. San Quintín queda a unas tres horas de camino desde Ensenada.",
        "Algunas zonas necesitan autorización para volar, como la cercana al aeropuerto de Tijuana. Revisamos la ubicación exacta antes del primer vuelo y lo coordinamos con quien dirige la búsqueda.",
      ],
    },
    {
      id: "costo",
      heading: "How it is priced",
      headingEs: "Cómo se cobra",
      body: [
        "By the day of search. The day includes the pilot, the observer, the drone and batteries, travel from Ensenada and the search plan. You get a closed price per day before we start, so the family knows exactly what each day costs.",
        "Boats, helicopter and current studies are quoted separately and only if the search needs them.",
      ],
      bodyEs: [
        "Por día de búsqueda. El día incluye piloto, observador, dron y baterías, traslado desde Ensenada y el plan de búsqueda. Te damos un precio cerrado por día antes de empezar, para que la familia sepa exactamente cuánto cuesta cada jornada.",
        "Las embarcaciones, el helicóptero y el estudio de corrientes se cotizan aparte y solo si la búsqueda los necesita.",
      ],
    },
  ],
  faq: [
    {
      q: "Do you replace the fire department, the Navy or civil protection?",
      qEs: "¿Sustituyen a Bomberos, a la Marina o a Protección Civil?",
      a: "No. The official search is theirs. We add aerial coverage of the places boats and ground teams cannot reach, and we share everything we see with whoever is leading the search.",
      aEs: "No. La búsqueda oficial es de ellos. Nosotros sumamos cobertura aérea de los lugares a los que no llegan las lanchas ni los equipos en tierra, y compartimos todo lo que vemos con quien dirige la búsqueda.",
    },
    {
      q: "How soon can you start?",
      qEs: "¿Qué tan rápido pueden empezar?",
      a: "Between Tijuana and La Misión, usually the same day. Further south, the next morning. The first thing we send is the search plan, before we fly.",
      aEs: "Entre Tijuana y La Misión, normalmente el mismo día. Más al sur, a la mañana siguiente. Lo primero que enviamos es el plan de búsqueda, antes de volar.",
    },
    {
      q: "Do you fly at night?",
      qEs: "¿Vuelan de noche?",
      a: "No. Our equipment does not have a thermal camera, so we fly in daylight. If the search needs night flights, we tell you on the first call.",
      aEs: "No. Nuestro equipo no tiene cámara térmica, así que volamos de día. Si la búsqueda necesita vuelos de noche, te lo decimos en la primera llamada.",
    },
    {
      q: "Can the family coordinate from the United States?",
      qEs: "¿La familia puede coordinar desde Estados Unidos?",
      a: "Yes. We work in English and Spanish, and everything can be arranged by phone or WhatsApp. You get a message after every session.",
      aEs: "Sí. Trabajamos en inglés y en español, y todo se puede coordinar por teléfono o WhatsApp. Recibes un mensaje después de cada jornada.",
    },
    {
      q: "What happens to the images?",
      qEs: "¿Qué pasa con las imágenes?",
      a: "They are shared only with the authorities and the family. We never publish footage from a search.",
      aEs: "Se comparten solo con las autoridades y con la familia. Nunca publicamos material de una búsqueda.",
    },
    {
      q: "Do you take cases where a crime may be involved?",
      qEs: "¿Atienden casos en los que puede haber un delito de por medio?",
      a: "No. This service is for accidents at sea, on the coast and in the mountains. If a disappearance may be related to a crime, the search must be led by the state prosecutor's office and the state search commission.",
      aEs: "No. Este servicio es para accidentes en el mar, la costa y la sierra. Si una desaparición puede estar relacionada con un delito, la búsqueda la debe dirigir la Fiscalía y la Comisión de Búsqueda del estado.",
    },
  ],
  related: [],
};
