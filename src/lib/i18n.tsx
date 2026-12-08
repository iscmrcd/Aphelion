import { useRouter } from "@tanstack/react-router";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";

export type Lang = "en" | "es";

/**
 * Spanish is the site's main language: a URL without ?lang renders in Spanish
 * and English lives at ?lang=en. Most clients are in Baja California, and link
 * previews (WhatsApp, Facebook) and Google read the bare URL, so the bare URL
 * has to be the Spanish page.
 */
export const DEFAULT_LANG: Lang = "es";
const STORAGE_KEY = "aphelion.lang";

/** Reads ?lang=es|en from the current URL (client only). */
function langFromUrl(): Lang | null {
  if (typeof window === "undefined") return null;
  const v = new URLSearchParams(window.location.search).get("lang");
  return v === "es" || v === "en" ? v : null;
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

/** Crawlable language destination, preserving the current query context and hash. */
export function languageHref(pathname: string, search: string, hash: string, lang: Lang): string {
  const params = new URLSearchParams(search);
  params.delete("lang");
  if (lang === "en") params.set("lang", "en");
  const query = params.toString();
  return `${pathname}${query ? `?${query}` : ""}${hash ? `#${hash.replace(/^#/, "")}` : ""}`;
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
   * initialLang comes from ?lang in the URL, which the server already knows.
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
          // Same page, new ?lang. `to` is required here: without it the router
          // cannot resolve the target route's search type and rejects the reducer.
          to: pathname,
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
