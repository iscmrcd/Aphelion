import assert from "node:assert/strict";
import { test } from "node:test";
import { languageHref, detectLang } from "./i18n";
import { buildHead, localizedPageUrl, localizePageGraph, ORGANIZATION_JSONLD, SITE_URL } from "./seo";

test("language destinations preserve dynamic path, service/ref query and hash without lang=es", () => {
  assert.equal(languageHref("/blog/doctoralia-vale-la-pena", "?servicio=web&ref=diagnostico&lang=en", "section-2", "es"), "/blog/doctoralia-vale-la-pena?servicio=web&ref=diagnostico#section-2");
  assert.equal(languageHref("/contacto", "?servicio=web&ref=diagnostico", "#form", "en"), "/contacto?servicio=web&ref=diagnostico&lang=en#form");
  assert.equal(languageHref("/", "?lang=es", "", "en"), "/?lang=en");
});

test("a saved English preference cannot override a clean Spanish URL", () => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "window");
  const browser = { location: { search: "" }, localStorage: { getItem: () => "en" } };
  Object.defineProperty(globalThis, "window", { configurable: true, value: browser });
  try {
    assert.equal(detectLang(), "es");
    browser.location.search = "?lang=en";
    assert.equal(detectLang(), "en");
    browser.location.search = "?lang=es";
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
      assert.deepEqual(graph.publisher, ORGANIZATION_JSONLD);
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
    ...graph, url: `${SITE_URL}/recursos/diagnostico?lang=en`,
    hasPart: [{ "@type": "WebApplication", url: `${SITE_URL}/recursos/diagnostico/medicos?lang=en` }],
    mainEntity: { "@type": "ItemList", itemListElement: [{ "@type": "ListItem", url: `${SITE_URL}/blog/mcp-vs-api?lang=en` }] },
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", item: `${SITE_URL}?lang=en` }, { "@type": "ListItem", item: { "@type": "WebPage", "@id": `${SITE_URL}/blog?lang=en` } }] },
  });
  assert.equal(JSON.stringify(graph), before);
});