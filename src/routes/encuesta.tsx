import { createFileRoute } from "@tanstack/react-router";
import { Survey } from "@/components/survey/Survey";
import { buildHead, validateLangSearch } from "@/lib/seo";

/**
 * /encuesta en español y /survey en inglés. El par de URLs se declara en
 * src/lib/lang-url.ts. Es un link que se manda a prospectos, no una página para
 * buscadores: va con noindex y fuera del sitemap.
 */
export const Route = createFileRoute("/encuesta")({
  validateSearch: validateLangSearch,
  loaderDeps: ({ search }) => ({ lang: search.lang }),
  loader: ({ deps }) => deps,
  head: ({ loaderData }) => {
    const head = buildHead({
      path: "/encuesta",
      lang: loaderData?.lang ?? "es",
      en: {
        title: "Digital Review Survey | Aphelion",
        description:
          "Tell us about your business in about 3 minutes and we'll prepare a review of your digital presence.",
      },
      es: {
        title: "Encuesta para tu diagnóstico digital | Aphelion",
        description:
          "Cuéntanos de tu negocio en unos 3 minutos y preparamos un diagnóstico de tu presencia digital.",
      },
    });
    return { ...head, meta: [...head.meta, { name: "robots", content: "noindex, follow" }] };
  },
  component: Survey,
});
