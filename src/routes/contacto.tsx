import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { useLang, useT } from "@/lib/i18n";
import { submitLead } from "@/lib/notify-server";
import { buildHead, SITE_URL, validateLangSearch } from "@/lib/seo";
import { trackContactFormResult } from "@/lib/pixel";
import { leadAttribution } from "@/lib/attribution";
import { LAST_LEAD_KEY, SpamNotice } from "@/components/SpamNotice";

type ContactPref = "whatsapp" | "llamada" | "email";

export const Route = createFileRoute("/contacto")({
  validateSearch: validateLangSearch,
  loaderDeps: ({ search }) => ({ lang: search.lang }),
  loader: ({ deps }) => deps,

  head: ({ loaderData }) =>
    buildHead({
      path: "/contacto",
      lang: loaderData?.lang ?? "es",
      en: {
        title: "Contact Aphelion: Get a Quote for Your Project",
        description:
          "Tell us about your business and what you need: a website, social media, ads, drone video or AI. We reply within 24 hours. Tijuana and Ensenada.",
        ogTitle: "Get a quote from Aphelion",
        ogDescription:
          "Website, social media, ads, drone video or AI. Tell us what you need and we reply within 24 hours.",
      },
      es: {
        title: "Contacto: Cotiza tu Página Web o Campaña | Aphelion",
        description:
          "Cuéntanos de tu negocio y qué necesitas: página web, redes sociales, anuncios, video con dron o IA. Te respondemos en menos de 24 horas. Tijuana y Ensenada.",
        ogTitle: "Cotiza tu proyecto con Aphelion",
        ogDescription:
          "Página web, redes sociales, anuncios, video con dron o IA. Cuéntanos qué necesitas y te respondemos en menos de 24 horas.",
      },
      jsonLd: {
        "@type": "ContactPage",
        name: "Contact Aphelion",
        url: `${SITE_URL}/contacto`,
      },
    }),
  component: ContactoPage,
});

/**
 * Slugs the service pages and the diagnostic can send in ?servicio=…, mapped to
 * the index of the chip they should pre-select. Language independent on purpose:
 * the URL never has to know whether the visitor is reading English or Spanish.
 */
const SERVICE_SLUGS: Record<string, number> = {
  websites: 0,
  web: 0,
  marketing: 1,
  "agente-ia": 2,
  "whatsapp-ia": 2,
  contenido: 3,
  video: 4,
  dron: 4,
  "video-con-dron": 4,
  branding: 5,
  saas: 6,
  automatizacion: 6,
  produccion: 3,
};

function ContactoPage() {
  const t = useT();
  const { lang } = useLang();
  const navigate = useNavigate();
  const { servicio, ref } = Route.useSearch();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [waHref, setWaHref] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [industry, setIndustry] = useState<string>("");
  const [contactPref, setContactPref] = useState<ContactPref>("whatsapp");
  const submittingRef = useRef(false);
  const captureIdRef = useRef<string | null>(null);

  // Order matters: SERVICE_SLUGS points at these indexes.
  const SERVICES = [
    t("A website", "Página web"),
    t("Ads on Meta and Google", "Publicidad en Meta y Google"),
    t("AI assistant and automation", "Asistente IA y automatización"),
    t("Social media content", "Contenido para redes"),
    t("Video and photo (incl. drone)", "Video y foto (incluye dron)"),
    t("Brand design", "Diseño de marca"),
    t("A custom system", "Sistema a medida"),
    t("Not sure, advise me", "Aún no sé, oriéntenme"),
  ];

  /**
   * The business type replaced the budget question. Visitors arriving from a
   * low entry-price ad saw "Less than $20,000" as the smallest option and
   * either left or felt small before the first call; budget is better talked
   * through on the call. The type of business, matching the diagnostic
   * verticals, tells us more about how to prepare that call.
   */
  const INDUSTRIES = [
    t("Clinic or medical practice", "Clínica o consultorio"),
    t("Dental practice", "Consultorio dental"),
    t("Beauty and wellness", "Belleza y bienestar"),
    t("Construction and architecture", "Construcción y arquitectura"),
    t("Real estate", "Inmobiliaria"),
    t("Restaurant or café", "Restaurante o café"),
    t("Hotel or lodging", "Hotel u hospedaje"),
    t("Tourism and tours", "Turismo y tours"),
    t("Professional services", "Servicios profesionales"),
    t("Shop or retail", "Tienda o comercio"),
    t("Other", "Otro"),
  ];

  const toggleService = (s: string) =>
    setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  /**
   * Preselect the chip the visitor already showed interest in. Kept in an
   * effect (not initial state) because the chip labels depend on the language,
   * which is only known after hydration.
   */
  const preselected = servicio ? SERVICE_SLUGS[servicio] : undefined;
  useEffect(() => {
    if (preselected !== undefined) setServices([SERVICES[preselected]]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preselected, t]);

  const fromDiagnostic = ref === "diagnostico";
  const contextLabel =
    preselected !== undefined
      ? SERVICES[preselected]
      : fromDiagnostic
        ? t("Diagnostic results", "Resultados del diagnóstico")
        : "";

  /**
   * The old version built a WhatsApp link, opened it in a new tab and marked
   * itself sent regardless of what happened next. A blocked popup, a desktop
   * without WhatsApp Web, or second thoughts before pressing send all lost the
   * lead silently. Now the submission goes to the server first and the success
   * state depends on what the server actually reported. WhatsApp stays, but as
   * a second, optional route the visitor takes on purpose.
   */
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submittingRef.current || !e.currentTarget.reportValidity()) return;
    submittingRef.current = true;
    if (!captureIdRef.current) captureIdRef.current = crypto.randomUUID();
    const eventId = `contact:${captureIdRef.current}`;
    setSending(true);
    setFailed(false);

    const data = new FormData(e.currentTarget);
    const service = services.join(", ");
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const prefLabel = {
      whatsapp: "WhatsApp",
      llamada: t("Phone call", "Llamada"),
      email: "Email",
    }[contactPref];
    const lines = t(
      [
        `Hi, I'm ${name}.`,
        `Company: ${data.get("company") || "—"}`,
        `Email: ${data.get("email")}`,
        `Phone: ${phone || "—"}`,
        `Contact me by: ${prefLabel}`,
        `Business type: ${industry || "—"}`,
        `Service: ${service || "—"}`,
        "",
        `${data.get("message")}`,
      ],
      [
        `Hola, soy ${name}.`,
        `Empresa: ${data.get("company") || "—"}`,
        `Email: ${data.get("email")}`,
        `Teléfono: ${phone || "—"}`,
        `Contactarme por: ${prefLabel}`,
        `Giro: ${industry || "—"}`,
        `Servicio: ${service || "—"}`,
        "",
        `${data.get("message")}`,
      ],
    ).join("\n");
    setWaHref(`https://wa.me/526461293352?text=${encodeURIComponent(lines)}`);

    let attribution = { channel: "", detail: "" };
    try {
      attribution = leadAttribution();
    } catch {
      // Attribution is a nice-to-have; never block the lead.
    }

    try {
      const res = await submitLead({
        data: {
          source: "contact-form",
          captureId: captureIdRef.current,
          name,
          email,
          phone,
          contactPref,
          channel: attribution.channel,
          channelDetail: attribution.detail,
          company: String(data.get("company") || ""),
          service: service || "",
          industry: industry || "",
          message: String(data.get("message") || ""),
          // Includes the query string so the notification email shows which
          // service page or diagnostic sent the visitor here.
          path:
            typeof window !== "undefined" ? window.location.pathname + window.location.search : "",
        },
      });
      if (res?.ok === true) {
        trackContactFormResult(res, eventId);
        try {
          window.sessionStorage.setItem(
            LAST_LEAD_KEY,
            JSON.stringify({ pref: contactPref, hasEmail: !!email }),
          );
        } catch {
          // Only drives the spam reminder.
        }
        setSent(true);
        // Keep the confirmed inline state as a fallback if navigation fails.
        // The destination never contains contact fields or fires another Lead.
        await navigate({ to: "/gracias", search: { lang }, replace: true }).catch(() => {});
      } else setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      submittingRef.current = false;
      setSending(false);
    }
  }

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-950 antialiased selection:bg-neutral-950 selection:text-white">
      <section className="px-4 py-10 sm:px-5 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-neutral-500">
              {t("Contact", "Contacto")}
            </p>
            <h1 className="text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.03em]">
              {t("Tell us what's on your mind.", "Cuéntanos qué tienes en mente.")}
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-500 sm:mt-5 sm:text-base">
              {t(
                "We reply within 24 hours. If your project fits, we'll set up a free 30-minute call to understand scope, timelines and budget.",
                "Respondemos en menos de 24 horas. Si tu proyecto encaja, agendamos una llamada de 30 minutos sin compromiso para entender alcance, tiempos y presupuesto.",
              )}
            </p>

            {/* Mobile: the contact list below is hidden so the form shows up
                sooner; WhatsApp stays one tap away. */}
            <a
              href="https://wa.me/526461293352"
              className="mt-4 inline-flex text-sm font-medium text-neutral-950 underline-offset-4 hover:underline lg:hidden"
            >
              {t("Rather WhatsApp? Message us →", "¿Prefieres WhatsApp? Escríbenos →")}
            </a>

            <div className="mt-10 hidden space-y-4 border-t border-neutral-200 pt-8 lg:block">
              <Item
                label={t("Email", "Email")}
                value="hola@aphelion.mx"
                href="mailto:hola@aphelion.mx"
              />
              <Item
                label="WhatsApp"
                value={t("Message us directly", "Escríbenos directo")}
                href="https://wa.me/526461293352"
              />
              <Item
                label={t("Location", "Ubicación")}
                value={t(
                  "Ensenada · Valle de Guadalupe · Mexico",
                  "Ensenada · Valle de Guadalupe · México",
                )}
              />
            </div>
          </div>

          <div className="rounded-3xl border border-neutral-200 bg-white p-5 sm:p-8">
            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-950 text-white">
                  <Check className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-medium tracking-[-0.02em]">
                  {t("We have your message", "Ya tenemos tu mensaje")}
                </h2>
                <p className="mt-3 max-w-sm text-sm text-neutral-500">
                  {t(
                    "It reached us and we reply within 24 hours. If you would rather talk now, WhatsApp is below.",
                    "Nos llegó y respondemos en menos de 24 horas. Si prefieres hablar ahora, abajo está el WhatsApp.",
                  )}
                </p>
                {contactPref === "email" && <SpamNotice />}
                {waHref && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center justify-center rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-950 transition hover:border-neutral-950"
                  >
                    {t("Continue on WhatsApp", "Seguir por WhatsApp")}
                  </a>
                )}
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 text-xs font-medium text-neutral-500 underline-offset-4 hover:text-neutral-950 hover:underline"
                >
                  {t("Send another message", "Enviar otro mensaje")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Confirms the visitor's context carried over, so they don't
                    have to re-explain what they were just reading. */}
                {contextLabel && (
                  <div className="flex items-center gap-2 rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-xs text-neutral-600">
                    <span className="font-medium uppercase tracking-[0.12em] text-neutral-400">
                      {t("About", "Sobre")}
                    </span>
                    <span className="font-medium text-neutral-950">{contextLabel}</span>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                  <Field name="name" label={t("Name *", "Nombre *")} required />
                  <Field name="company" label={t("Company", "Empresa")} />
                </div>
                <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                  {/* WhatsApp is where prospects answer and where we close, so it
                      stays required unless the visitor chose email. Sent exactly
                      as typed. */}
                  <Field
                    name="phone"
                    label={
                      contactPref === "email"
                        ? t("WhatsApp / Phone", "WhatsApp / Teléfono")
                        : t("WhatsApp / Phone *", "WhatsApp / Teléfono *")
                    }
                    type="tel"
                    required={contactPref !== "email"}
                  />
                  <Field
                    name="email"
                    label={contactPref === "email" ? t("Email *", "Email *") : t("Email", "Email")}
                    type="email"
                    required={contactPref === "email"}
                  />
                </div>

                {/* Segmented control instead of another row of chips: a single
                    choice that is always answered reads as a setting, not a
                    question, and takes one line. */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs text-neutral-500">
                    {t("Best way to reach you", "Prefiero que me contacten por")}
                  </span>
                  <div
                    role="radiogroup"
                    aria-label={t("Preferred contact method", "Medio de contacto preferido")}
                    className="grid grid-cols-3 rounded-full border border-neutral-200 bg-neutral-50 p-1"
                  >
                    {(
                      [
                        ["whatsapp", "WhatsApp"],
                        ["llamada", t("Call", "Llamada")],
                        ["email", "Email"],
                      ] as [ContactPref, string][]
                    ).map(([k, label]) => (
                      <button
                        key={k}
                        type="button"
                        role="radio"
                        aria-checked={contactPref === k}
                        onClick={() => setContactPref(k)}
                        className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                          contactPref === k
                            ? "bg-neutral-950 text-white shadow-sm"
                            : "text-neutral-500 hover:text-neutral-950"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                {contactPref === "email" && (
                  <p className="-mt-2 text-xs text-neutral-500">
                    {t(
                      "We'll write from hola@aphelion.mx. If you don't see it, check your spam folder.",
                      "Te escribiremos desde hola@aphelion.mx. Si no lo ves, revisa tu carpeta de spam.",
                    )}
                  </p>
                )}

                <div>
                  <label className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-neutral-500">
                    {t("What kind of business is it?", "¿Qué giro es tu negocio?")}
                  </label>
                  <div className="-mx-5 grid auto-cols-max grid-flow-col grid-rows-2 gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
                    {INDUSTRIES.map((s) => (
                      <Chip
                        key={s}
                        active={industry === s}
                        onClick={() => setIndustry(industry === s ? "" : s)}
                      >
                        {s}
                      </Chip>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-neutral-500">
                    {t("What do you need?", "¿Qué necesitas?")}{" "}
                    <span className="normal-case tracking-normal text-neutral-400">
                      {t("(pick any)", "(puedes elegir varias)")}
                    </span>
                  </label>
                  <div className="-mx-5 grid auto-cols-max grid-flow-col grid-rows-2 gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
                    {SERVICES.map((s) => (
                      <Chip key={s} active={services.includes(s)} onClick={() => toggleService(s)}>
                        {s}
                      </Chip>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-neutral-500"
                  >
                    {t("Tell us about the project (optional)", "Cuéntanos del proyecto (opcional)")}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    maxLength={1000}
                    className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-base text-neutral-950 outline-none sm:text-sm transition placeholder:text-neutral-400 focus:border-neutral-950 focus:bg-white"
                    placeholder={t(
                      "What you need to solve, timelines, reference links…",
                      "Qué necesitas resolver, tiempos, ligas de referencia…",
                    )}
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex w-full items-center justify-center rounded-full bg-neutral-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:opacity-60 sm:w-auto"
                >
                  {sending ? t("Sending…", "Enviando…") : t("Send message", "Enviar mensaje")}
                </button>

                {/* If the server could not take it, say so and give a route
                    that does not depend on us, instead of a false success. */}
                {failed && (
                  <div className="rounded-2xl border border-neutral-300 bg-white p-4 text-sm">
                    <p className="text-neutral-800">
                      {t(
                        "We could not register your message. Nothing was lost on your side, but please use one of these so it reaches us:",
                        "No pudimos registrar tu mensaje. No perdiste nada de tu lado, pero usa una de estas para que sí nos llegue:",
                      )}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {waHref && (
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center rounded-full bg-neutral-950 px-4 py-2 text-xs font-medium text-white"
                        >
                          WhatsApp
                        </a>
                      )}
                      <a
                        href="mailto:hola@aphelion.mx"
                        className="inline-flex items-center rounded-full border border-neutral-300 px-4 py-2 text-xs font-medium text-neutral-950"
                      >
                        hola@aphelion.mx
                      </a>
                    </div>
                  </div>
                )}
                <p className="text-xs text-neutral-400">
                  {t(
                    "By submitting you agree to be contacted about your request. We don't share your information.",
                    "Al enviar aceptas que te contactemos sobre tu solicitud. No compartimos tu información.",
                  )}
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function Field({
  name,
  label,
  type = "text",
  required = false,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-neutral-500"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        maxLength={255}
        className="w-full rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-base text-neutral-950 outline-none sm:text-sm transition placeholder:text-neutral-400 focus:border-neutral-950 focus:bg-white"
      />
    </div>
  );
}

function Chip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
        active
          ? "border-neutral-950 bg-neutral-950 text-white"
          : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-950"
      }`}
    >
      {children}
    </button>
  );
}

function Item({ label, value, href }: { label: string; value: string; href?: string }) {
  const content = (
    <div className="flex items-baseline justify-between gap-4">
      <span className="text-xs font-medium uppercase tracking-[0.12em] text-neutral-500">
        {label}
      </span>
      <span className="text-sm text-neutral-950">{value}</span>
    </div>
  );
  if (href) {
    return (
      <a href={href} className="block transition hover:opacity-70">
        {content}
      </a>
    );
  }
  return content;
}
