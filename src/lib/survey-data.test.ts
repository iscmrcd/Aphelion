import assert from "node:assert/strict";
import { test } from "node:test";
import { localizedPath, splitLangPath } from "./lang-url";
import {
  answersText,
  cleanAnswers,
  encodeAnswers,
  FIELDS,
  hintOf,
  optionsOf,
  placeholderOf,
  questionOf,
  SCENES,
  SECTIONS,
  visibleScenes,
  withIndustry,
  type Answers,
} from "./survey-data";
import { findingsFor } from "./survey-findings";
import {
  INDUSTRIES,
  LISTING_NAMES,
  searchIndustries,
  SOCIAL_NAMES,
  SOURCE_NAMES,
} from "./survey-industries";

const industries = Object.keys(INDUSTRIES);
const field = (id: string) => FIELDS.find((f) => f.id === id)!;
const laptops: Answers = {
  name: "Loop Laptops",
  ind: "tech",
  goal: ["online"],
  multi: "yes",
  br: [
    { n: "Pilsen", c: 85, m: true },
    { n: "Cicero", c: 45, m: false },
  ],
  list: ["amazon"],
  web: "no",
  ch: ["phone"],
  ads: "never",
};
const ids = (a: Answers, short = true) =>
  visibleScenes(a, short).flatMap((s) => s.fields.map((f) => f.id));

test("field ids are unique and every text exists in both languages for every industry", () => {
  assert.equal(new Set(FIELDS.map((f) => f.id)).size, FIELDS.length);
  for (const ind of industries)
    for (const f of FIELDS) {
      const a = { ind };
      const texts = [questionOf(f, a), hintOf(f, a), placeholderOf(f, a)].filter(Boolean);
      const options = optionsOf(f, a);
      assert.equal(new Set(options.map((o) => o[0])).size, options.length, `${ind}/${f.id}`);
      for (const o of options) texts.push([o[1], o[2]]);
      for (const x of texts) assert.ok(x?.[0] && x?.[1], `${ind}/${f.id}: falta un idioma`);
    }
});

test("conditions only point at existing fields and options", () => {
  for (const f of FIELDS)
    for (const [id, values] of Object.entries({ ...f.when, ...f.unless })) {
      const target = field(id);
      assert.ok(target, `${f.id} depende de ${id}, que no existe`);
      const valid = optionsOf(target, {}).map((o) => o[0]);
      for (const v of values) assert.ok(valid.includes(v), `${f.id}: ${id} no tiene "${v}"`);
    }
});

test("every industry is complete and only names known networks, listings and sources", () => {
  for (const [id, i] of Object.entries(INDUSTRIES)) {
    for (const k of i.social) assert.ok(SOCIAL_NAMES[k], `${id}: ${k}`);
    for (const k of i.listings) assert.ok(LISTING_NAMES[k], `${id}: ${k}`);
    for (const k of i.sources) assert.ok(SOURCE_NAMES[k], `${id}: ${k}`);
    assert.ok(i.goals.length >= 5 && i.goals.length <= 6, id);
    assert.ok(i.sources.length >= 5 && i.sources.length <= 6, id);
  }
  const order = SCENES.map((s) => s.section);
  assert.deepEqual(
    order,
    [...order].sort((x, y) => x - y),
  );
  assert.equal(new Set(order).size, SECTIONS.length);
});

test("nobody reads an option that does not fit their business", () => {
  const options = (id: string, ind: string) => optionsOf(field(id), { ind }).map((o) => o[0]);
  const text = (id: string, ind: string) => optionsOf(field(id), { ind }).join(" ").toLowerCase();
  // Un café no toma reservaciones ni cotiza; un restaurante sí reserva.
  assert.ok(!options("goal", "cafe").includes("book") && options("goal", "food").includes("book"));
  for (const ind of ["food", "cafe", "bar", "truck", "grocery"])
    assert.doesNotMatch(text("goal", ind), /cotiza|consulta|quote|inquir/, ind);
  assert.ok(!ids({ ind: "cafe" }).includes("book") && ids({ ind: "cafe" }).includes("menu"));
  // Una tienda de laptops no ve OpenTable, menú ni reservaciones.
  assert.ok(!options("list", "tech").includes("opentable"));
  assert.ok(!ids({ ind: "tech" }).some((x) => ["menu", "book", "quote", "inv"].includes(x)));
  // El inventario en la página solo se pregunta si hay página.
  assert.ok(!ids({ ind: "realestate", web: "no" }).includes("inv"));
  assert.ok(ids({ ind: "realestate", web: "yes" }).includes("inv"));
  assert.ok(!options("limit", "health").includes("stock"));
});

test("the industry finder understands everyday words in both languages", () => {
  const cases: Record<string, string> = {
    taquería: "food",
    café: "cafe",
    "coffee shop": "cafe",
    dentista: "health",
    "nail salon": "beauty",
    "tienda de laptops": "tech",
    plomero: "contractor",
    "house cleaning": "home",
    "salón de uñas": "beauty",
    "venta de autos usados": "dealer",
    seminuevos: "dealer",
    llantera: "auto",
    "venta de casas": "realestate",
    "food truck": "truck",
  };
  for (const [typed, ind] of Object.entries(cases))
    assert.ok(searchIndustries(typed).includes(ind), `${typed} → ${searchIndustries(typed)}`);
  assert.deepEqual(searchIndustries("  "), []);
  assert.deepEqual(searchIndustries("xyzzy"), []);
});

test("the public version stays short in every industry", () => {
  for (const ind of industries) {
    const count = visibleScenes({ ind, multi: "yes", web: "yes", ch: ["whatsapp"] }, true).length;
    assert.ok(count <= 22, `${ind}: ${count} pantallas`);
  }
});

test("changing the industry drops answers from the previous one", () => {
  const next = withIndustry({ ...laptops, goal: ["open"], origin: ["market", "walk"] }, "cafe");
  assert.equal(next.goal, undefined);
  assert.deepEqual(withIndustry(laptops, "tech").goal, laptops.goal);
  assert.deepEqual(next.origin, ["walk"]);
  assert.deepEqual(next.list, []);
});

test("answers that stopped applying are dropped and the panel code round-trips", () => {
  const clean = cleanAnswers({
    ...laptops,
    menu: "yes",
    cap: 10,
    url: "x",
    list: ["amazon", "opentable"],
  });
  assert.deepEqual(clean, laptops);
  const code = encodeAnswers(clean, "es").match(/^APH1\.([\w-]+)\.$/)?.[1] ?? "";
  const decoded = JSON.parse(Buffer.from(code, "base64url").toString("utf8"));
  assert.deepEqual(decoded, { l: "es", a: clean });
  assert.match(answersText(clean, "es"), /Pilsen: 85% \(principal\); Cicero: 45%/);
});

test("findings come only from answers, follow the goal and never mention price or level", () => {
  assert.deepEqual(findingsFor({ name: "X", ind: "food", who: "Ana" }), []);
  const found = findingsFor({ ...laptops, web: "yes", gbp: "no", ecom: ["none"], reply: "d" });
  assert.equal(found.length, 3);
  assert.ok(
    found.some((f) => f.id === "ecommerce"),
    "la meta es vender en línea",
  );
  const busy = findingsFor({ ind: "food", multi: "no", cap: 90 })[0];
  assert.match(busy.title[0], /no les cabe/);
  for (const ind of industries)
    for (const cap of [10, 50, 75, 95]) {
      const all = findingsFor(
        { ind, multi: "no", cap, gbp: "no", web: "no", reply: "d", book: "no" },
        20,
      );
      assert.ok(all.length >= 3, ind);
      for (const f of all)
        for (const x of [...f.title, ...f.text])
          assert.doesNotMatch(x, /\$|USD|small|medium|large|undefined|NaN/i);
    }
});

test("the survey is /encuesta in Spanish and /survey in English", () => {
  assert.equal(localizedPath("/encuesta", "es"), "/encuesta");
  assert.equal(localizedPath("/encuesta", "en"), "/survey");
  for (const path of ["/survey", "/en/survey", "/en/encuesta"])
    assert.deepEqual(splitLangPath(path), { path: "/encuesta", lang: "en" });
});
