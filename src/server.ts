import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { localizedPath, splitLangPath } from "./lib/lang-url";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

const NON_DOCUMENT_PATH =
  /^\/(?:api|_serverFn|_server|__l5e|assets|images|fonts|media|videos|@vite|src|node_modules|\.well-known)(?:\/|$)/;

function isDocumentPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  if (normalized === "/sitemap.xml" || normalized === "/robots.txt") return false;
  if (NON_DOCUMENT_PATH.test(normalized)) return false;
  // Public files are assets even when their directory is not listed above.
  return !(normalized.split("/").pop() ?? "").includes(".");
}

/**
 * Spanish owns the clean URL and English lives under /en. ?lang=en was the
 * English URL until December 2026 and is still indexed and linked, so it moves
 * permanently to /en; ?lang=es drops to the clean URL. On a path that already
 * has /en the path wins and any ?lang is discarded.
 * Normalize only document GET/HEAD requests and calculate every change before
 * returning, so /page/?lang=en reaches /en/page in one permanent redirect.
 * Query context survives; fragments never reach the server. Unknown paths
 * still continue to the router and return their real 404 after normalization.
 */
export function canonicalDocumentRedirect(request: Request): Response | null {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const url = new URL(request.url);
  if (!isDocumentPath(url.pathname)) return null;

  const removeSlash = url.pathname.length > 1 && url.pathname.endsWith("/");
  const languages = url.searchParams.getAll("lang");
  const { path: cleanPath, lang: pathLang } = splitLangPath(
    url.pathname.replace(/\/+$/, "") || "/",
  );
  const isUniform = (lang: string) =>
    languages.length > 0 && languages.every((value) => value === lang);
  const toEnglish = pathLang === "es" && isUniform("en");
  const dropLang = languages.length > 0 && (pathLang === "en" || toEnglish || isUniform("es"));
  // /en/encuesta and /en/survey are the same page as /survey.
  const toAlias = pathLang === "en" && localizedPath(cleanPath, "en") !== url.pathname;
  if (!removeSlash && !dropLang && !toAlias) return null;

  url.pathname = localizedPath(cleanPath, toEnglish ? "en" : pathLang);
  if (dropLang) url.searchParams.delete("lang");
  return new Response(null, { status: 301, headers: { location: url.toString() } });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const redirect = canonicalDocumentRedirect(request);
    if (redirect) return redirect;
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
