import haimaDesk from "@/assets/portfolio/haima-desk.png.asset.json";
import haimaIpad from "@/assets/portfolio/haima-ipad.png.asset.json";
import haimaIphone from "@/assets/portfolio/haima-iphone.png.asset.json";
import velportHero from "@/assets/portfolio/velport-hero.jpg.asset.json";
import velportWork from "@/assets/portfolio/velport-work.jpg.asset.json";
import velportProcess from "@/assets/portfolio/velport-process.jpg.asset.json";
import velportMobile from "@/assets/portfolio/velport-mobile.jpg.asset.json";

export type ProjectSlide = { src: string; es: string; en: string };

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
    type: "Web de servicios navales",
    typeEn: "Yacht refit & repair website",
    client: "Velport Shipyard",
    location: "Ensenada",
    summary:
      "De una presencia que no reflejaba su experiencia a un sitio que presenta con claridad sus servicios de refit y reparación.",
    summaryEn:
      "From a website that undersold the shipyard's expertise to a clearer presentation of its refit and repair services.",
    diagnosis:
      "30 años operando en Ensenada con una presencia digital que no transmitía precisión, confianza ni control. La experiencia previa no acompañaba la expectativa de propietarios de yachts que buscan refit y reparación de alto nivel.",
    solution:
      "Replanteamiento digital desde cero: arquitectura orientada a conversión, UX/UI minimalista, mobile-first, SEO técnico y contenido estratégico, presentación de servicios especializados y lead journey preparado para campañas de Google y Meta.",
    cover: velportHero.url,
    diagnosisEn:
      "An established shipyard in Ensenada needed a digital presence that reflected the precision and care expected by yacht owners.",
    solutionEn:
      "A new website structure and mobile-first design, technical SEO, strategic content and a clear enquiry journey for specialist refit and repair services.",
    photos: [velportWork.url, velportProcess.url, velportMobile.url],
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
      "Cada perfil tiene su panel. El cliente paga con Stripe y recibe por correo un enlace para seguir su pedido. Las cuentas dadas de alta por Buena Mano pueden entrar con Google. En cocina, el panadero ve los totales por día e imprime un ticket por pedido. El repartidor consulta sus entregas. Administración gestiona créditos, abonos, zonas y tarifas por kilómetro.",
    solutionEn:
      "Each role has its own dashboard. Customers pay with Stripe and receive an order tracking link by email. Customers with accounts set up by Buena Mano can sign in with Google. Bakers see daily totals and print a ticket for each order. Drivers see their deliveries, while managers handle credit, payments, delivery zones and rates per kilometre.",
    cover: "/images/portfolio/buena-mano/portada.webp",
    slides: bakerySlides,
    url: "https://buenamanopan.com/",
  },
];
