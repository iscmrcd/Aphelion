import assert from "node:assert/strict";
import { test } from "node:test";
import { languageHref, detectLang } from "./i18n";
import { languageRewrite, localizedPath, splitLangPath } from "./lang-url";
import { buildHead, localizedPageUrl, localizePageGraph, ORGANIZATION_JSONLD, SITE_URL } from "./seo";

test("language destinations preserve dynamic path, service/ref query and hash without lang=es", () => {
  assert.equal(languageHref("/blog/doctoralia-vale-la-pena", "?servicio=web&ref=diagnostico&lang=en", "section-2", "es"), "/blog/doctoralia-vale-la-pena?servicio=web&ref=diagnostico#section-2");
  assert.equal(languageHref("/contacto", "?servicio=web&ref=diagnostico", "#form", "en"), "/en/contacto?servicio=web&ref=diagnostico#form");
  assert.equal(languageHref("/", "?lang=es", "", "en"), "/en");
  assert.equal(languageHref("/en", "", "", "es"), "/");
  assert.equal(languageHref("/en/seo", "?ref=x", "", "es"), "/seo?ref=x");
  assert.equal(languageHref("/en/seo", "", "", "en"), "/en/seo");
});

test("a saved English preference cannot override a clean Spanish URL", () => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "window");
  const browser = { location: { pathname: "/seo" }, localStorage: { getItem: () => "en" } };
  Object.defineProperty(globalThis, "window", { configurable: true, value: browser });
  try {
    assert.equal(detectLang(), "es");
    browser.location.pathname = "/en/seo";
    assert.equal(detectLang(), "en");
    browser.location.pathname = "/ensenada";
    assert.equal(detectLang(), "es");
  } finally {
    if (descriptor) Object.defineProperty(globalThis, "window", descriptor);
    else Reflect.deleteProperty(globalThis, "window");
  }
});

test("canonical, og:url and every page graph use the same localized URL", () => {
  for (const lang of ["es", "en"] as const) {
    for (const type of ["Article", "Service", "CollectionPage", "WebApplication", "ContactPage", "WebSite"]) {
      const path = type === "WebSite" ? "/" : "/blog/doctoralia-vale-la-pena";
      const head = buildHead({ path, lang, en: { title: "English", description: "EN" }, es: { title: "Español", description: "ES" }, jsonLd: {
        "@type": type, url: localizedPageUrl(path),
        mainEntityOfPage: { "@type": "WebPage", "@id": localizedPageUrl(path) },
        provider: { "@id": `${SITE_URL}/#business` }, publisher: ORGANIZATION_JSONLD,
      } });
      const self = localizedPageUrl(path, lang);
      assert.equal(head.links.find((link) => link.rel === "canonical")?.href, self);
      assert.equal(head.meta.find((meta) => meta.property === "og:url")?.content, self);
      const graph = JSON.parse(head.scripts[0]?.children ?? "{}");
      assert.equal(graph.url, self);
      assert.equal(graph.mainEntityOfPage["@id"], self);
      assert.equal(graph.provider["@id"], `${SITE_URL}/#business`);
      const { description, ...identity } = graph.publisher;
      const { description: spanish, ...expected } = ORGANIZATION_JSONLD;
      assert.deepEqual(identity, expected);
      assert.equal(description === spanish, lang === "es");
    }
  }
});

test("nested breadcrumbs, collection items and diagnostic hasPart localize; entities/media/external URLs do not", () => {
  const graph = {
    "@type": "CollectionPage", url: `${SITE_URL}/recursos/diagnostico`,
    hasPart: [{ "@type": "WebApplication", url: `${SITE_URL}/recursos/diagnostico/medicos` }],
    mainEntity: { "@type": "ItemList", itemListElement: [{ "@type": "ListItem", url: `${SITE_URL}/blog/mcp-vs-api` }] },
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", item: SITE_URL }, { "@type": "ListItem", item: { "@type": "WebPage", "@id": `${SITE_URL}/blog` } }] },
    provider: { "@type": "Organization", url: SITE_URL },
    image: `${SITE_URL}/images/cover.jpg`, telephone: "tel:+526461293352",
    external: { "@type": "WebPage", url: "https://example.com/page" },
  };
  const before = JSON.stringify(graph);
  assert.deepEqual(localizePageGraph(graph, "en"), {
    ...graph, url: `${SITE_URL}/en/recursos/diagnostico`,
    hasPart: [{ "@type": "WebApplication", url: `${SITE_URL}/en/recursos/diagnostico/medicos` }],
    mainEntity: { "@type": "ItemList", itemListElement: [{ "@type": "ListItem", url: `${SITE_URL}/en/blog/mcp-vs-api` }] },
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", item: `${SITE_URL}/en` }, { "@type": "ListItem", item: { "@type": "WebPage", "@id": `${SITE_URL}/en/blog` } }] },
  });
  assert.equal(JSON.stringify(graph), before);
});

test("the router rewrite maps /en to the internal lang and back, leaving other parameters alone", () => {
  const input = (path: string) => { const url = languageRewrite.input({ url: new URL(path, SITE_URL) }); return url.pathname + url.search + url.hash; };
  const output = (path: string) => { const url = languageRewrite.output({ url: new URL(path, SITE_URL) }); return url.pathname + url.search + url.hash; };
  assert.equal(input("/en"), "/?lang=en");
  assert.equal(input("/en/seo?ref=x#faq"), "/seo?ref=x&lang=en#faq");
  assert.equal(input("/seo"), "/seo");
  for (const path of ["/", "/seo", "/ensenada", "/energia"]) assert.equal(input(path), path);
  assert.equal(output("/?lang=en"), "/en");
  assert.equal(output("/seo?ref=x&lang=en#faq"), "/en/seo?ref=x#faq");
  assert.equal(output("/gracias?lang=es"), "/gracias");
  assert.equal(output("/seo?ref=x"), "/seo?ref=x");
  for (const path of ["/en", "/en/blog/guia-seo", "/en/contacto?servicio=web", "/seo"]) assert.equal(output(input(path)), path);
});

test("the prefix is stripped once, so /en/en/x stays an unknown page", () => {
  assert.deepEqual(splitLangPath("/en/en/seo"), { path: "/en/seo", lang: "en" });
  assert.equal(localizedPath("/", "en"), "/en");
  assert.equal(localizedPageUrl("/", "en"), `${SITE_URL}/en`);
  assert.equal(localizedPageUrl("/", "es"), SITE_URL);
});
