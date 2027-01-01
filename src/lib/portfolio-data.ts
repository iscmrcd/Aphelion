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
