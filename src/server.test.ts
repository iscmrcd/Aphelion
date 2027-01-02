import assert from "node:assert/strict";
import { test } from "node:test";
import { canonicalDocumentRedirect } from "./server";

function redirect(path: string, method = "GET") {
  return canonicalDocumentRedirect(new Request(`https://aphelion.mx${path}`, { method }));
}

function location(path: string, method = "GET") {
  return redirect(path, method)?.headers.get("location");
}

test("redundant Spanish is removed from clean documents and the root", () => {
  assert.equal(
    location("/recursos/diagnostico/otros?lang=es"),
    "https://aphelion.mx/recursos/diagnostico/otros",
  );
  assert.equal(location("/?lang=es"), "https://aphelion.mx/");
});

test("Spanish and trailing slash normalize in one response while campaign and business params survive", () => {
  const response = redirect(
    "/recursos/diagnostico/otros/?lang=es&utm_source=newsletter&utm_campaign=spring&servicio=web&ref=diagnostico",
  );
  assert.equal(response?.status, 301);
  assert.equal(
    response?.headers.get("location"),
    "https://aphelion.mx/recursos/diagnostico/otros?utm_source=newsletter&utm_campaign=spring&servicio=web&ref=diagnostico",
  );
  assert.equal(response?.body, null);
});

test("HEAD behaves like GET and POST is never redirected", () => {
  assert.equal(location("/blog/regulacion-de-drones-en-mexico/?lang=es", "HEAD"), "https://aphelion.mx/blog/regulacion-de-drones-en-mexico");
  assert.equal(redirect("/contacto/?lang=es", "POST"), null);
});

test("the old ?lang=en URLs move permanently to /en in one hop", () => {
  assert.equal(redirect("/?lang=en")?.status, 301);
  assert.equal(location("/?lang=en"), "https://aphelion.mx/en");
  assert.equal(location("/blog/regulacion-de-drones-en-mexico?lang=en"), "https://aphelion.mx/en/blog/regulacion-de-drones-en-mexico");
  assert.equal(location("/recursos/diagnostico/otros?lang=en&ref=email"), "https://aphelion.mx/en/recursos/diagnostico/otros?ref=email");
  assert.equal(
    location("/blog/regulacion-de-drones-en-mexico/?lang=en&utm_medium=social"),
    "https://aphelion.mx/en/blog/regulacion-de-drones-en-mexico?utm_medium=social",
  );
});

test("/en is already canonical: only slashes and leftover lang parameters are cleaned", () => {
  for (const path of ["/en", "/en/seo", "/en/contacto?servicio=web", "/ensenada"]) assert.equal(redirect(path), null, path);
  assert.equal(location("/en/"), "https://aphelion.mx/en");
  assert.equal(location("/en/seo/"), "https://aphelion.mx/en/seo");
  assert.equal(location("/en/seo?lang=en"), "https://aphelion.mx/en/seo");
  assert.equal(location("/en/seo/?lang=es&ref=x"), "https://aphelion.mx/en/seo?ref=x");
});

test("mixed or unsupported language values are not discarded", () => {
  assert.equal(redirect("/contacto?lang=es&lang=en"), null);
  assert.equal(redirect("/contacto?lang=fr"), null);
});

test("RPC, API, assets, sitemap and robots stay outside document normalization", () => {
  for (const path of [
    "/_serverFn/saveDiagnostic/?lang=en",
    "/images/team/photo.jpg?lang=en",
    "/_serverFn/saveDiagnostic/?lang=es",
    "/_server/handler/?lang=es",
    "/api/public/webhook/?lang=es",
    "/__l5e/assets-v1/image.svg/?lang=es",
    "/assets/site.js/?lang=es",
    "/images/team/photo.jpg/?lang=es",
    "/sitemap.xml/?lang=es",
    "/robots.txt/?lang=es",
  ]) {
    assert.equal(redirect(path), null, path);
  }
});

test("a fragment on a synthetic request survives normalization; real HTTP fragments never reach the server", () => {
  assert.equal(
    location("/contacto/?lang=es&servicio=web#form"),
    "https://aphelion.mx/contacto?servicio=web#form",
  );
});

test("unknown documents normalize without becoming a home redirect", () => {
  assert.equal(location("/ruta-inexistente/?lang=es"), "https://aphelion.mx/ruta-inexistente");
});

test("every spelling of the English survey ends at /survey in one redirect", () => {
  const url = "https://aphelion.mx/survey";
  for (const path of ["/en/encuesta", "/en/survey", "/survey/", "/en/encuesta/", "/encuesta?lang=en", "/survey/?lang=en", "/survey?lang=es"])
    assert.equal(location(path), url, path);
  assert.equal(location("/en/encuesta?utm_source=ipad"), `${url}?utm_source=ipad`);
  assert.equal(redirect("/survey"), null);
  assert.equal(redirect("/encuesta"), null);
  assert.equal(location("/en/contacto/"), "https://aphelion.mx/en/contacto");
  assert.equal(redirect("/en/contacto"), null);
});
