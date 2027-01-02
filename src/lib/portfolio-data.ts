import haimaDesk from "@/assets/portfolio/haima-desk.png.asset.json";
import haimaIpad from "@/assets/portfolio/haima-ipad.png.asset.json";
import haimaIphone from "@/assets/portfolio/haima-iphone.png.asset.json";
import velportHero from "@/assets/portfolio/velport-hero.jpg.asset.json";
import velportWork from "@/assets/portfolio/velport-work.jpg.asset.json";
import velportProcess from "@/assets/portfolio/velport-process.jpg.asset.json";
import velportMobile from "@/assets/portfolio/velport-mobile.jpg.asset.json";

export type ProjectSlide = {
  src: string;
  es: string;
  en: string;
  link?: { url: string; urlEn?: string; es: string; en: string };
  pdf?: { es: string; en: string };
};

const shipyardSlides: ProjectSlide[] = [
  {
    src: "/images/portfolio/velport/crm.webp",
    es: "CRM del astillero con solicitudes por embarcación y próximos contactos",
    en: "Shipyard CRM with enquiries by vessel and upcoming follow-ups",
  },
  {
    src: "/images/portfolio/velport/operaciones.webp",
    es: "Avance de cada trabajo, materiales y horas de taller",
    en: "Job progress, materials and labour hours by service",
  },
  {
    src: "/images/portfolio/velport/cotizacion.webp",
    es: "Cotización de maniobras, estancia y pintura de fondo",
    en: "Quote for haul-out, yard storage and bottom painting",
    pdf: {
      es: "/images/portfolio/velport/cotizacion-es.pdf",
      en: "/images/portfolio/velport/cotizacion-en.pdf",
    },
  },
  {
    src: "/images/portfolio/velport/cobranza.webp",
    es: "Cuenta del proyecto y recibo de abono con el saldo pendiente",
    en: "Project invoice and payment receipt showing the remaining balance",
    pdf: {
      es: "/images/portfolio/velport/cobranza-es.pdf",
      en: "/images/portfolio/velport/cobranza-en.pdf",
    },
  },
  {
    src: velportHero.url,
    es: "Página de inicio del astillero en Ensenada",
    en: "Homepage for the Ensenada shipyard",
  },
  {
    src: velportWork.url,
    es: "Galería de trabajos del astillero",
    en: "Shipyard project gallery",
  },
  {
    src: velportProcess.url,
    es: "Etapas del proyecto para el propietario de la embarcación",
    en: "Project stages explained for vessel owners",
  },
  {
    src: velportMobile.url,
    es: "Consulta de servicios desde el celular",
    en: "Exploring shipyard services on a phone",
  },
];

const bakerySlides: ProjectSlide[] = [
  {
    src: "/images/portfolio/buena-mano/tienda.webp",
    es: "Catálogo y pedido en tablet",
    en: "Tablet storefront and cart",
  },
  {
    src: "/images/portfolio/buena-mano/celular.webp",
    es: "Pedidos desde el celular y pagos con Stripe",
    en: "Mobile ordering and Stripe payments",
  },
  {
    src: "/images/portfolio/buena-mano/mostrador.webp",
    es: "Punto de venta en mostrador",
    en: "In-store point of sale",
  },
  {
    src: "/images/portfolio/buena-mano/cocina.webp",
    es: "La panadera consulta cuántas piezas hornear",
    en: "The baker checks how many pieces to bake",
  },
  {
    src: "/images/portfolio/buena-mano/ticket.webp",
    es: "Ticket de producción de 80 mm con folio y piezas por preparar",
    en: "80 mm kitchen ticket with order number and quantities",
  },
  {
    src: "/images/portfolio/buena-mano/pedido-carta.webp",
    es: "Recibo del pedido BM-1400 en hoja carta, con productos, envío y total",
    en: "Letter-size receipt for order BM-1400 with item prices, delivery and total",
    pdf: {
      es: "/images/portfolio/buena-mano/pedido-carta.pdf",
      en: "/images/portfolio/buena-mano/pedido-carta.pdf",
    },
  },
  {
    src: "/images/portfolio/buena-mano/rastreo.webp",
    es: "Seguimiento desde el correo de confirmación, sin iniciar sesión",
    en: "Track an order from the confirmation email without signing in",
  },
  {
    src: "/images/portfolio/buena-mano/entrega.webp",
    es: "Entrega a domicilio con tarifa por kilómetro",
    en: "Home delivery with distance-based fees",
  },
  {
    src: "/images/portfolio/buena-mano/credito.webp",
    es: "Crédito y cobros por cliente",
    en: "Customer credit and balances",
  },
  {
    src: "/images/portfolio/buena-mano/acceso.webp",
    es: "Acceso directo a la tienda web",
    en: "Home screen shortcut to the store",
  },
];

export type PortfolioProject = {
  id: string;
  name: string;
  /** Short descriptor shown under the name */
  type: string;
  typeEn: string;
  /** Project card image, presented at 16:11. */
  cover?: string;
  photos?: string[];
  /** Captioned 3:2 gallery, including the cover. */
  slides?: ProjectSlide[];
  /** Live site URL, if public. */
  url?: string;
  urlEn?: string;
  /** Project metadata fields */
  client?: string;
  location?: string;
  diagnosis?: string;
  solution?: string;
  diagnosisEn?: string;
  solutionEn?: string;
  /** What changed for the client, without estimated performance figures. */
  summary: string;
  summaryEn: string;
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "envolt",
    name: "ENVOLT",
    type: "Web bilingüe + catálogo solar",
    typeEn: "Bilingual site + solar catalogue",
    client: "ENVOLT",
    location: "Ensenada",
    summary:
      "¿Paneles para una casa o para un velero? La web de ENVOLT explica qué cambia en cada instalación y qué datos reunir para cotizarla.",
    summaryEn:
      "Solar panels for a house or a sailboat? ENVOLT’s website explains how each installation differs and what to have ready for a quote.",
    diagnosis:
      "En una casa, el punto de partida es el recibo de luz. En un velero, importan el espacio en cubierta y los equipos que se usan al fondear. ENVOLT necesitaba orientar a ambos clientes en español e inglés.",
    diagnosisEn:
      "Homeowners start with an electricity bill. Boat owners need to consider deck space and the equipment they run at anchor. ENVOLT needed to guide both audiences in Spanish and English.",
    solution:
      "Organizamos el sitio por tipo de proyecto y creamos un catálogo ilustrado de paneles, inversores, baterías y estructuras. Cada ciudad tiene su propia página. El formulario adapta las preguntas al proyecto y prepara un resumen que el cliente puede descargar para pedir una cotización.",
    solutionEn:
      "We organised the site by project type and illustrated the solar panels, inverters, batteries and mounting systems in the catalogue. Each city has its own page. The form adapts to the project and prepares a downloadable brief that customers can share when requesting a quote.",
    cover: "/images/portfolio/envolt/portada.webp",
    url: "https://envolt.lovable.app/es/",
    urlEn: "https://envolt.lovable.app/en/",
    slides: [
      {
        src: "/images/portfolio/envolt/inicio.webp",
        es: "Inicio de ENVOLT con una vivienda solar en la costa de Baja California",
        en: "ENVOLT’s homepage featuring a solar home on the Baja California coast",
      },
      {
        src: "/images/portfolio/envolt/movil.webp",
        es: "En el celular, una casa en español y un velero en inglés",
        en: "Mobile pages for homes in Spanish and boats in English",
        link: {
          url: "https://envolt.lovable.app/es/soluciones/paneles-solares-para-embarcaciones/",
          urlEn: "https://envolt.lovable.app/en/solutions/solar-panels-for-boats/",
          es: "Ver embarcaciones",
          en: "Explore boats",
        },
      },
      {
        src: "/images/portfolio/envolt/equipos.webp",
        es: "Catálogo ilustrado de los cuatro componentes del sistema solar",
        en: "Illustrated catalogue of four solar system components",
        link: {
          url: "https://envolt.lovable.app/es/equipos-solares/",
          urlEn: "https://envolt.lovable.app/en/solar-equipment/",
          es: "Ver equipos",
          en: "View equipment",
        },
      },
      {
        src: "/images/portfolio/envolt/ensenada.webp",
        es: "Página de Ensenada, base de operaciones de ENVOLT",
        en: "Local page for Ensenada, ENVOLT’s home base",
        link: {
          url: "https://envolt.lovable.app/es/cobertura/ensenada/",
          urlEn: "https://envolt.lovable.app/en/service-areas/ensenada/",
          es: "Ver Ensenada",
          en: "View Ensenada",
        },
      },
    ],
  },
  {
    id: "bravabarra",
    name: "BravaBarra",
    type: "Campañas + cotizaciones",
    typeEn: "Landing page + quote requests",
    client: "BravaBarra",
    location: "Ensenada",
    summary:
      "Quien llega desde un anuncio puede elegir la barra y pedir una cotización para su evento desde el celular.",
    summaryEn:
      "Visitors coming from an ad can choose a bar service and request a quote for their event on their phone.",
    diagnosis:
      "Para cotizar una boda o un evento de empresa, BravaBarra necesita saber dónde será, para qué fecha y cuántos invitados habrá. La página tenía que reunir esos datos desde el primer contacto.",
    diagnosisEn:
      "To quote a wedding or corporate event, BravaBarra needs the venue, date and guest count. The page needed to collect all three details on the first enquiry.",
    solution:
      "Diseñamos una página para las campañas de la barra móvil. El visitante explora la carta, elige el servicio y comparte los datos del evento. A través de Resend, el equipo recibe un correo con el diseño de BravaBarra, la fecha y los invitados a primera vista, y un botón para responder al cliente.",
    solutionEn:
      "We built a landing page for the mobile bar’s campaigns. Visitors browse the drinks, pick a service and share their event details. Resend delivers a branded email to the team with the date and guest count front and centre and a button to reply to the customer.",
    cover: "/images/portfolio/bravabarra/portada.webp",
    slides: [
      {
        src: "/images/portfolio/bravabarra/web.webp",
        es: "Página de campaña para la barra móvil de coctelería",
        en: "Campaign landing page for the mobile cocktail bar",
      },
      {
        src: "/images/portfolio/bravabarra/evento.webp",
        es: "Solicitud de cotización para una boda de 120 invitados",
        en: "Mobile quote request for a wedding with 120 guests",
      },
      {
        src: "/images/portfolio/bravabarra/correo.webp",
        es: "Correo que recibe el equipo con los datos del evento y el contacto",
        en: "The email the team receives with the event details and contact information",
      },
    ],
    url: "https://bravabarra.com/",
  },
  {
    id: "sunset-coffee-roasters",
    name: "Sunset Coffee Roasters",
    type: "Mayoreo + menú digital",
    typeEn: "Wholesale + digital menu",
    client: "Sunset Coffee Roasters",
    location: "Ensenada",
    summary:
      "Café al mayoreo para negocios y un menú por QR para quienes visitan las dos barras de Sunset.",
    summaryEn:
      "Cafés can request a wholesale coffee quote. At Sunset’s tables, customers scan a QR code to choose a drink.",
    diagnosis:
      "Sunset quería abrir su línea de mayoreo a cafeterías, hoteles y restaurantes. Al mismo tiempo, necesitaba un menú fácil de consultar en sus dos sucursales y una forma de distinguir esas visitas del tráfico de mayoreo.",
    diagnosisEn:
      "Sunset wanted to launch a wholesale coffee line for cafés, hotels and restaurants. Its two locations also needed an easy way to share the menu and distinguish local visits from wholesale enquiries.",
    solution:
      "Creamos un cotizador que pregunta por el tueste, la molienda y el consumo mensual. En Centro y Obrera, el QR de cada mesa abre el menú con precios y bebidas de temporada. Con una URL exclusiva para el menú, el píxel de Meta puede distinguir esas visitas de las consultas de mayoreo.",
    solutionEn:
      "We built a quote form that asks about roast, grind and monthly volume. At Centro and Obrera, table QR codes open a menu with prices and seasonal drinks. A dedicated menu URL lets the Meta pixel distinguish those visits from wholesale enquiries.",
    cover: "/images/portfolio/sunset/portada.webp",
    slides: [
      {
        src: "/images/portfolio/sunset/web.webp",
        es: "La tostadora de Ensenada y su oferta para negocios y hogares",
        en: "The Ensenada roastery and its range for businesses and homes",
      },
      {
        src: "/images/portfolio/sunset/mayoreo.webp",
        es: "Cotización por tueste, presentación y consumo mensual",
        en: "Wholesale enquiry by roast, format and monthly volume",
        link: {
          url: "https://sunsetcoffeeroasters.mx/mayoreo/cotizar",
          es: "Ver cotizador",
          en: "View quote form",
        },
      },
      {
        src: "/images/portfolio/sunset/menu.webp",
        es: "Menú de Centro y Obrera desde el QR de la mesa",
        en: "The menu at Centro and Obrera, opened from a table QR code",
        link: {
          url: "https://sunsetcoffeeroasters.mx/menu",
          es: "Ver menú",
          en: "View menu",
        },
      },
    ],
    url: "https://sunsetcoffeeroasters.mx/",
  },
  {
    id: "bluesea",
    name: "Bluesea",
    type: "Catálogo B2B + CRM",
    typeEn: "B2B catalogue + CRM",
    client: "Bluesea",
    location: "Ensenada",
    summary:
      "Del corte de atún a la cotización. Un catálogo gourmet para chefs y un CRM para el equipo de ventas.",
    summaryEn:
      "From a cut of bluefin tuna to a quote. A gourmet seafood catalogue for chefs and a CRM for the sales team.",
    diagnosis:
      "Bluesea está preparando una línea gourmet de pescados y mariscos para restaurantes y compradores profesionales. El chef necesita ver el corte y su presentación. Ventas necesita saber qué le cotizó a cada cliente y hasta cuándo es válido el precio.",
    diagnosisEn:
      "Bluesea is developing a gourmet seafood range for restaurants and trade buyers. Chefs need to see the cut and how it is sold. Sales staff need to know what they quoted each customer and when the price expires.",
    solution:
      "Diseñamos un catálogo bilingüe con fotografías de los cortes, fichas de producto y una selección para solicitar precios. En el CRM, el equipo gestiona clientes y listas de precios, consulta versiones anteriores y genera cotizaciones en PDF con cantidades, envío y vigencia.",
    solutionEn:
      "We designed a bilingual catalogue with close-up photography, product details and a shortlist for price enquiries. In the CRM, the team manages customers and price lists, reviews previous versions and generates PDF quotes with quantities, shipping and expiry dates.",
    cover: "/images/portfolio/bluesea/portada.webp",
    slides: [
      {
        src: "/images/portfolio/bluesea/web.webp",
        es: "Catálogo de pescados y mariscos del mar de Baja",
        en: "Bluesea’s catalogue of fish and shellfish from Baja",
      },
      {
        src: "/images/portfolio/bluesea/producto.webp",
        es: "Ficha del lomo de atún aleta azul con descripción en audio",
        en: "Bluefin tuna loin with an audio description",
        link: {
          url: "https://bluesea.mx/productos/atun-aleta-azul",
          es: "Ver producto",
          en: "View product",
        },
      },
      {
        src: "/images/portfolio/bluesea/crm.webp",
        es: "Historial del cotizador por cliente, folio y vigencia",
        en: "Quote history by customer, reference number and expiry date",
      },
      {
        src: "/images/portfolio/bluesea/cotizacion.webp",
        es: "Cotización de ejemplo con precios por kilo, envío y total",
        en: "Sample quote with prices per kilogram, shipping and total",
        pdf: {
          es: "/images/portfolio/bluesea/cotizacion.pdf",
          en: "/images/portfolio/bluesea/cotizacion.pdf",
        },
      },
    ],
    url: "https://bluesea.mx/",
  },
  {
    id: "haima-banco-de-sangre",
    name: "HAIMA Banco de Sangre",
    type: "Sistema web + IA",
    typeEn: "Web system + AI",
    client: "HAIMA Banco de Sangre",
    location: "Tijuana",
    summary:
      "De consultas y citas por teléfono a una agenda en línea, inventario en vivo y atención con IA bilingüe.",
    summaryEn:
      "From phone enquiries and donor bookings to online appointments, live inventory and bilingual AI assistance.",
    diagnosis:
      "25 años operando en Tijuana sin infraestructura digital. Alta dependencia de llamadas, conmutador y consultas manuales para verificar disponibilidad y agendar donadores.",
    solution:
      "Panel de inventario en vivo con sincronización pública, agenda de citas 24/7, asistente con IA en español e inglés, filtro de 8 preguntas previas y recordatorios por email, SMS y WhatsApp.",
    cover: haimaDesk.url,
    diagnosisEn:
      "A blood bank in Tijuana relying on phone calls and manual enquiries to check availability and schedule donors.",
    solutionEn:
      "A live inventory panel with a public view, online appointment booking, a bilingual AI assistant, pre-screening questions and email, SMS and WhatsApp reminders.",
    photos: [haimaIpad.url, haimaIphone.url],
    url: "https://haima.health/",
  },
  {
    id: "velport-shipyard",
    name: "Velport Shipyard",
    type: "CRM + operaciones navales",
    typeEn: "Shipyard CRM + operations",
    client: "Velport Shipyard",
    location: "Ensenada",
    summary:
      "Desde la primera consulta en la web hasta el último pago, el astillero lleva el seguimiento de cada embarcación en un solo lugar.",
    summaryEn:
      "From the first website enquiry to the final payment, the shipyard tracks each vessel in one place.",
    diagnosis:
      "Una solicitud de pintura de fondo implica más que cotizar la pintura. El equipo necesita conocer la eslora, planear las maniobras, calcular los días en el astillero y dar seguimiento al propietario.",
    solution:
      "Conectamos el sitio web con un CRM a medida. El equipo recibe la solicitud, programa el siguiente contacto y genera la cotización en español o inglés. Al aprobarla, la convierte en proyecto. El panel muestra el avance de cada servicio, los gastos y los pagos recibidos. Cada abono genera un recibo en PDF con el saldo pendiente.",
    cover: "/images/portfolio/velport/portada.webp",
    diagnosisEn:
      "A bottom paint enquiry involves more than pricing the paint. The team needs the length of the vessel, a haul-out plan, an estimate of the time in the yard and a way to follow up with the owner.",
    solutionEn:
      "We connected the website to a custom CRM. The team receives enquiries, schedules follow-ups and prepares quotes in English or Spanish. An approved quote becomes a project. The dashboard shows progress, expenses and payments for each job. Each payment generates a PDF receipt with the remaining balance.",
    slides: shipyardSlides,
    url: "https://www.velportastilleros.com/",
  },
  {
    id: "buena-mano",
    name: "Buena Mano",
    type: "App web + punto de venta",
    typeEn: "Web app + point of sale",
    client: "Buena Mano · Soluciones en pan",
    location: "Ensenada",
    summary:
      "Del carrito al horno. La panadería reúne los pedidos de la tienda en línea y el mostrador para saber cuánto hornear y dónde entregar.",
    summaryEn:
      "From cart to oven. The bakery brings online and counter orders together to plan each bake and delivery.",
    diagnosis:
      "Antes de encender el horno, el equipo necesita saber cuántos panes de cada tipo debe preparar para cada fecha. También tiene que calcular el envío y llevar el saldo de cada cliente a crédito.",
    diagnosisEn:
      "Before the ovens heat up, the team needs a count for each type of bread by delivery date. They also need to calculate delivery fees and keep track of customer balances.",
    solution:
      "Cada perfil tiene su panel. El cliente paga con Stripe y recibe por correo un enlace para seguir su pedido. Puede descargar el recibo en PDF. Las cuentas dadas de alta por Buena Mano pueden entrar con Google. En cocina, el panadero ve los totales por día e imprime un ticket por pedido. El repartidor consulta sus entregas. Administración gestiona créditos, abonos, zonas y tarifas por kilómetro.",
    solutionEn:
      "Each role has its own dashboard. Customers pay with Stripe and receive an order tracking link by email. They can download a PDF receipt. Customers with accounts set up by Buena Mano can sign in with Google. Bakers see daily totals and print a ticket for each order. Drivers see their deliveries, while managers handle credit, payments, delivery zones and rates per kilometre.",
    cover: "/images/portfolio/buena-mano/portada.webp",
    slides: bakerySlides,
    url: "https://buenamanopan.com/",
  },
];
