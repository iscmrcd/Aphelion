import type { Lang } from "./i18n";

/**
 * Single source of truth for how a language maps to a URL.
 *
 * Spanish owns the clean path (/seo) and English lives under /en (/en/seo).
 * Routes are declared once, without a language: the router rewrite below turns
 * /en/seo into the internal location /seo?lang=en on the way in, and back into
 * /en/seo on the way out. `search.lang` therefore stays the language source of
 * truth inside the app, but ?lang never shows up in a public URL.
 */
export const EN_PREFIX = "/en";

/**
 * Pages whose English URL is its own word instead of /en plus the Spanish one,
 * keyed by route path. They are links people read out or type: /survey.
 */
const EN_ALIASES: Record<string, string> = { "/encuesta": "/survey" };

/** Splits a public or internal pathname into its language and unprefixed path. */
export function splitLangPath(pathname: string): { path: string; lang: Lang } {
  if (pathname === EN_PREFIX) return { path: "/", lang: "en" };
  for (const [path, alias] of Object.entries(EN_ALIASES))
    if (pathname === alias || pathname === EN_PREFIX + alias) return { path, lang: "en" };
  if (pathname.startsWith(`${EN_PREFIX}/`))
    return { path: pathname.slice(EN_PREFIX.length), lang: "en" };
  return { path: pathname, lang: "es" };
}

/** Public pathname of a route path: "/" → "/en", "/seo" → "/en/seo", "/encuesta" → "/survey". */
export function localizedPath(path: string, lang: Lang): string {
  if (lang !== "en") return path;
  if (EN_ALIASES[path]) return EN_ALIASES[path];
  return path === "/" ? EN_PREFIX : `${EN_PREFIX}${path}`;
}

/**
 * Router rewrite. Both sides return a new URL instead of mutating the argument:
 * the router and the server handler keep using the one they passed in.
 */
export const languageRewrite = {
  input: ({ url }: { url: URL }): URL => {
    const { path, lang } = splitLangPath(url.pathname);
    if (lang !== "en") return url;
    const next = new URL(url);
    next.pathname = path;
    next.searchParams.set("lang", "en");
    return next;
  },
  output: ({ url }: { url: URL }): URL => {
    const lang = url.searchParams.get("lang");
    if (lang !== "en" && lang !== "es") return url;
    const next = new URL(url);
    next.searchParams.delete("lang");
    next.pathname = localizedPath(url.pathname, lang);
    return next;
  },
};
