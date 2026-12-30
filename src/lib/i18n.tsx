import { useRouter } from "@tanstack/react-router";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";

import { localizedPath, splitLangPath } from "./lang-url";

export type Lang = "en" | "es";

/**
 * Spanish is the site's main language: it owns the clean URL and English lives
 * under /en (see lang-url.ts). Most clients are in Baja California, and link
 * previews (WhatsApp, Facebook) and Google read the bare URL, so the bare URL
 * has to be the Spanish page.
 */
export const DEFAULT_LANG: Lang = "es";
const STORAGE_KEY = "aphelion.lang";

/** Reads the language from the current public URL (client only). */
function langFromUrl(): Lang | null {
  if (typeof window === "undefined") return null;
  return splitLangPath(window.location.pathname).lang;
}

/**
 * The URL is authoritative; saved choices must never change a clean Spanish URL.
 *
 * The browser language is deliberately not used. Google renders pages with an
 * English browser, so switching on navigator.language would show it the
 * English page at the Spanish URL. Visitors who want English use the toggle,
 * and that choice is remembered.
 */
export function detectLang(): Lang {
  return langFromUrl() ?? DEFAULT_LANG;
}

/**
 * Crawlable language destination, preserving the current query context and hash.
 * Accepts the router's internal pathname or the public one with /en.
 */
export function languageHref(pathname: string, search: string, hash: string, lang: Lang): string {
  const params = new URLSearchParams(search);
  params.delete("lang");
  const path = localizedPath(splitLangPath(pathname).path, lang);
  const query = params.toString();
  return `${path}${query ? `?${query}` : ""}${hash ? `#${hash.replace(/^#/, "")}` : ""}`;
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; ready: boolean };

const LangContext = createContext<Ctx>({
  lang: DEFAULT_LANG,
  setLang: () => {},
  ready: false,
});

export function LangProvider({
  children,
  initialLang,
}: {
  children: ReactNode;
  initialLang?: Lang;
}) {
  /*
   * initialLang comes from the URL (/en), which the server already knows.
   *
   * This provider used to hardcode English on the server and only detect the
   * language after hydration. The head() of every route did read ?lang, so a
   * crawler received a Spanish <title> wrapped around an English body — and,
   * worse, an explicit lang="en" telling it the page was English. Measured on
   * /marketing-medicos?lang=es: 258 English words against 1 Spanish one. The
   * sitemap has been advertising a ?lang=es alternate for all 84 URLs that
   * never actually rendered in Spanish.
   *
   * Initialising from the URL makes the server and the client agree on the
   * first paint, so there is no hydration mismatch and no flash of English on
   * a Spanish ad click.
   */
  const lang = initialLang ?? DEFAULT_LANG;
  const ready = true;
  const router = useRouter();

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang === "es" ? "es-MX" : "en";
    }
  }, [lang]);

  const setLang = useCallback(
    (l: Lang) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, l);
      } catch {
        /* ignore */
      }
      const { pathname, search, hash } = window.location;
      const href = languageHref(pathname, search, hash, l);
      if (href !== `${pathname}${search}${hash}`) {
        void router.navigate({
          // Same route, new language. `to` is the unprefixed route path (the
          // router adds /en) and is required here: without it the router
          // cannot resolve the target route's search type and rejects the reducer.
          to: splitLangPath(pathname).path,
          // Explicit undefined removes English instead of letting retainSearchParams restore it.
          search: (previous) => ({ ...previous, lang: l === "en" ? "en" : undefined }),
          hash: hash.replace(/^#/, ""),
          resetScroll: false,
        });
      }
    },
    [router],
  );

  const value = useMemo(() => ({ lang, setLang, ready }), [lang, setLang, ready]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Pick between an English and a Spanish value for the active language. */
export function useT() {
  const { lang } = useLang();
  return useCallback(<T,>(en: T, es: T): T => (lang === "es" ? es : en), [lang]);
}

export function pick<T>(lang: Lang, en: T, es: T): T {
  return lang === "es" ? es : en;
}
