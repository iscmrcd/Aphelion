import assert from "node:assert/strict";
import { test } from "node:test";
import { localizedPath, splitLangPath } from "./lang-url";
import {
  answersText,
  cleanAnswers,
  encodeAnswers,
  FIELDS,
  INDUSTRIES,
  LISTING_NAMES,
  optionsOf,
  questionOf,
  SCENES,
  SECTIONS,
  SOCIAL_NAMES,
  visibleScenes,
  type Answers,
} from "./survey-data";

const laptops: Answers = {
  name: "Loop Laptops",
  ind: "tech",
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

test("field ids are unique and every text exists in both languages", () => {
  assert.equal(new Set(FIELDS.map((f) => f.id)).size, FIELDS.length);
  for (const ind of Object.keys(INDUSTRIES))
    for (const f of FIELDS) {
      const texts = [questionOf(f, { ind }), f.hint, f.placeholder].filter(Boolean);
      for (const o of optionsOf(f, { ind })) texts.push([o[1], o[2]]);
      for (const x of texts) assert.ok(x?.[0] && x?.[1], `${f.id}: falta un idioma`);
    }
});

test("conditions only point at existing fields and options", () => {
  for (const f of FIELDS)
    for (const [id, values] of Object.entries({ ...f.when, ...f.unless })) {
      const target = FIELDS.find((x) => x.id === id);
      assert.ok(target, `${f.id} depende de ${id}, que no existe`);
      const valid = optionsOf(target, {}).map((o) => o[0]);
      for (const v of values) assert.ok(valid.includes(v), `${f.id}: ${id} no tiene "${v}"`);
    }
});

test("industries only name known networks and listings, and sections are in order", () => {
  for (const i of Object.values(INDUSTRIES)) {
    for (const k of i.social) assert.ok(SOCIAL_NAMES[k], k);
    for (const k of i.listings) assert.ok(LISTING_NAMES[k], k);
  }
  const order = SCENES.map((s) => s.section);
  assert.deepEqual(
    order,
    [...order].sort((x, y) => x - y),
  );
  assert.equal(new Set(order).size, SECTIONS.length);
});

test("questions follow the industry: no OpenTable or menu for a laptop shop", () => {
  const listing = FIELDS.find((f) => f.id === "list")!;
  const names = (ind: string) => optionsOf(listing, { ind }).map((o) => o[0]);
  assert.ok(names("food").includes("opentable") && !names("tech").includes("opentable"));
  assert.ok(ids({ ind: "food" }).includes("menu") && !ids({ ind: "tech" }).includes("menu"));
  assert.ok(ids(laptops).includes("br") && !ids(laptops).includes("cap"));
  assert.ok(ids({ ind: "tech", multi: "no" }).includes("cap"));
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

test("the survey is /encuesta in Spanish and /survey in English", () => {
  assert.equal(localizedPath("/encuesta", "es"), "/encuesta");
  assert.equal(localizedPath("/encuesta", "en"), "/survey");
  for (const path of ["/survey", "/en/survey", "/en/encuesta"])
    assert.deepEqual(splitLangPath(path), { path: "/encuesta", lang: "en" });
});
