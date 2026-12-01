import { Link } from "@tanstack/react-router";
import { AphelionLogo } from "@/components/Brand";
import { FacebookIcon, InstagramIcon, PinterestIcon, XIcon } from "@/components/SocialIcons";
import { useT } from "@/lib/i18n";

export function SiteFooter() {
  const t = useT();
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark border-t border-white/10 bg-neutral-950 px-5 py-14 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <Link to="/" aria-label="Aphelion" className="inline-flex">
            <AphelionLogo className="h-6 w-auto brightness-0 invert" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
            {t(
              "Websites, campaigns and systems for your business.",
              "Páginas web, campañas y sistemas para tu negocio.",
            )}
          </p>
          <div className="mt-5 flex items-center gap-4">
            <a
              href="https://www.facebook.com/aphelion.mx"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-white/60 transition hover:text-white"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com/aphelion.mx/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-white/60 transition hover:text-white"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href="https://mx.pinterest.com/aphelionmx/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
              className="text-white/60 transition hover:text-white"
            >
              <PinterestIcon className="h-4 w-4" />
            </a>
            <a
              href="https://x.com/aphelionmx"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="text-white/60 transition hover:text-white"
            >
              <XIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/40">
            {t("Services", "Servicios")}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <Link to="/servicios" className="transition hover:text-white">
                {t("All services", "Todos los servicios")}
              </Link>
            </li>
            <li>
              <Link to="/servicios/websites" className="transition hover:text-white">
                {t("Websites", "Sitios web")}
              </Link>
            </li>
            <li>
              <Link to="/servicios/marketing" className="transition hover:text-white">
                {t("Marketing & Content", "Marketing y Contenido")}
              </Link>
            </li>
            <li>
              <Link to="/servicios/automatizacion" className="transition hover:text-white">
                {t("Automation & systems", "Automatización y sistemas")}
              </Link>
            </li>
            <li>
              <Link to="/servicios/produccion" className="transition hover:text-white">
                {t("Photo & video", "Foto y video")}
              </Link>
            </li>
            <li>
              <Link to="/servicios/video-con-dron" className="transition hover:text-white">
                {t("Drone Video", "Video con Dron")}
              </Link>
            </li>
            <li>
              <Link to="/busqueda-con-dron" className="transition hover:text-white">
                {t("Drone search support", "Búsqueda con dron")}
              </Link>
            </li>
            <li>
              <Link to="/seo" className="transition hover:text-white">
                SEO
              </Link>
            </li>
            <li>
              <Link to="/google-ads" className="transition hover:text-white">
                Google Ads
              </Link>
            </li>
            <li>
              <Link to="/meta-ads" className="transition hover:text-white">
                Meta Ads
              </Link>
            </li>
            <li>
              <Link to="/chatgpt-ads" className="transition hover:text-white">
                ChatGPT Ads
              </Link>
            </li>
            <li>
              <Link to="/ecommerce" className="transition hover:text-white">
                {t("Ecommerce", "Tiendas en línea")}
              </Link>
            </li>
            <li>
              <Link to="/branding" className="transition hover:text-white">
                Branding
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/40">
            Baja California
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <Link to="/agencia-marketing-digital-tijuana" className="transition hover:text-white">
                {t("Marketing agency in Tijuana", "Agencia de marketing en Tijuana")}
              </Link>
            </li>
            <li>
              <Link to="/seo-tijuana" className="transition hover:text-white">
                {t("SEO in Tijuana", "SEO en Tijuana")}
              </Link>
            </li>
            <li>
              <Link to="/diseno-web-tijuana" className="transition hover:text-white">
                {t("Web design in Tijuana", "Diseño web en Tijuana")}
              </Link>
            </li>
            <li>
              <Link to="/google-ads-tijuana" className="transition hover:text-white">
                {t("Google Ads in Tijuana", "Google Ads en Tijuana")}
              </Link>
            </li>
            <li>
              <Link to="/meta-ads-tijuana" className="transition hover:text-white">
                {t("Meta Ads in Tijuana", "Meta Ads en Tijuana")}
              </Link>
            </li>
            <li>
              <Link
                to="/agencia-marketing-digital-ensenada"
                className="transition hover:text-white"
              >
                {t("Marketing agency in Ensenada", "Agencia de marketing en Ensenada")}
              </Link>
            </li>
            <li>
              <Link to="/diseno-web-ensenada" className="transition hover:text-white">
                {t("Web design in Ensenada", "Diseño web en Ensenada")}
              </Link>
            </li>
            <li>
              <Link to="/seo-ensenada" className="transition hover:text-white">
                {t("SEO in Ensenada", "SEO en Ensenada")}
              </Link>
            </li>
            <li>
              <Link to="/google-ads-ensenada" className="transition hover:text-white">
                {t("Google Ads in Ensenada", "Google Ads en Ensenada")}
              </Link>
            </li>
            <li>
              <Link to="/meta-ads-ensenada" className="transition hover:text-white">
                {t("Meta Ads in Ensenada", "Meta Ads en Ensenada")}
              </Link>
            </li>
            <li>
              <Link to="/video-con-dron-ensenada" className="transition hover:text-white">
                {t("Drone video in Ensenada", "Video con dron en Ensenada")}
              </Link>
            </li>
            <li>
              <Link to="/agencia-marketing-digital-rosarito" className="transition hover:text-white">
                {t("Marketing agency in Rosarito", "Agencia de marketing en Rosarito")}
              </Link>
            </li>
            <li>
              <Link to="/agencia-marketing-digital-san-quintin" className="transition hover:text-white">
                {t("Marketing agency in San Quintín", "Agencia de marketing en San Quintín")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/40">
            {t("Company", "Compañía")}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <Link to="/trabajo" className="transition hover:text-white">
                {t("Our work", "Nuestro trabajo")}
              </Link>
            </li>
            <li>
              <Link to="/blog" className="transition hover:text-white">
                Blog
              </Link>
            </li>
            <li>
              <Link to="/marketing-medicos" className="transition hover:text-white">
                {t("Medical marketing", "Marketing médico")}
              </Link>
            </li>
            <li>
              <Link to="/precios" className="transition hover:text-white">
                {t("Pricing", "Precios")}
              </Link>
            </li>
            <li>
              <Link to="/contacto" className="transition hover:text-white">
                {t("Contact", "Contacto")}
              </Link>
            </li>
            <li>
              <Link to="/privacidad" className="transition hover:text-white">
                {t("Privacy notice", "Aviso de privacidad")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/40">
            {t("Get in touch", "Contáctanos")}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <a href="mailto:hola@aphelion.mx" className="transition hover:text-white">
                hola@aphelion.mx
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/526461293352"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white"
              >
                WhatsApp +52 646 129 3352
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40">
        <span>© {year} Aphelion.</span>
        <span>
          {t(
            "Ensenada · Valle de Guadalupe · Tijuana · Mexico",
            "Ensenada · Valle de Guadalupe · Tijuana · México",
          )}
        </span>
      </div>
    </footer>
  );
}
