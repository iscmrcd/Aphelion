/**
 * Genera docs/encuesta-flujo.md a partir de src/lib/survey-data.ts, para poder
 * leer y discutir la encuesta sin abrir el código.
 *
 * Uso: node scripts/survey-flow.mjs  (Node 22.18 o posterior)
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  FIELDS,
  INDUSTRIES,
  LISTING_NAMES,
  optionsOf,
  questionOf,
  SCENES,
  SECTIONS,
  SOCIAL_NAMES,
  visibleScenes,
} from "../src/lib/survey-data.ts";

const OUT = fileURLToPath(new URL("../docs/encuesta-flujo.md", import.meta.url));
const MARK = "<!-- GENERADO: no editar a mano desde aquí -->";
const TYPES = {
  one: "una opción",
  many: "varias opciones",
  text: "texto corto",
  area: "texto largo",
  cap: "barra de 0 a 100%",
  br: "lista de sucursales, cada una con su barra de 0 a 100%",
  pair: "calificación y número de reseñas",
};
const byId = Object.fromEntries(FIELDS.map((f) => [f.id, f]));
const OWN_TABLE = { ind: "ver Giros", list: "ver Giros", vol: "rangos, ver Giros" };

const condition = (c, joiner) =>
  Object.entries(c)
    .map(([id, values]) => {
      const names = values.map((v) => optionsOf(byId[id], {}).find((o) => o[0] === v)?.[1] ?? v);
      return `\`${id}\` es ${names.join(" / ")}`;
    })
    .join(joiner);

const options = (f) => {
  if (OWN_TABLE[f.id]) return OWN_TABLE[f.id];
  const list = optionsOf(f, {});
  return list.map((o) => (o[1] === o[2] ? o[1] : `${o[1]} (${o[2]})`)).join(" · ");
};

const lines = [MARK, "", "## Recorrido completo", ""];
lines.push(
  "**Pública** = sale en `/encuesta` y `/survey`. **Solo equipo** = solo en la versión larga que se llena en persona.",
);
SECTIONS.forEach((section, i) => {
  lines.push("", `### ${section[0]} / ${section[1]}`, "");
  SCENES.filter((s) => s.section === i).forEach((s, k) => {
    lines.push(`**Pantalla ${i + 1}.${k + 1}**${s.title ? `: ${s.title[0]} / ${s.title[1]}` : ""}`, "");
    for (const f of s.fields) {
      const q = questionOf(f, {});
      const tags = [f.short ? "Pública" : "Solo equipo", TYPES[f.type], f.required && "obligatoria"];
      lines.push(`- \`${f.id}\` **${q[0]}** / ${q[1]}`);
      lines.push(`  - ${tags.filter(Boolean).join(" · ")}`);
      if (f.hint) lines.push(`  - Ayuda: ${f.hint[0]}`);
      if (f.when) lines.push(`  - Aparece si ${condition(f.when, " y ")}`);
      if (f.unless) lines.push(`  - No aparece si ${condition(f.unless, " y ")}`);
      const list = options(f);
      if (list) lines.push(`  - Opciones: ${list}`);
    }
    lines.push("");
  });
});

lines.push(
  "## Giros",
  "",
  "El giro decide qué plataformas se muestran, qué redes van primero y cómo se pregunta el volumen. Apple Maps y Bing Places salen en todos.",
  "",
  "| id | Giro | Plataformas | Redes que van primero | Volumen |",
  "| --- | --- | --- | --- | --- |",
);
for (const [id, i] of Object.entries(INDUSTRIES)) {
  const ranges = optionsOf(byId.vol, { ind: id }).map((o) => o[1]);
  lines.push(
    `| \`${id}\` | ${i.name[0]} / ${i.name[1]} | ${i.listings.map((k) => LISTING_NAMES[k]).join(", ")} | ${i.social.map((k) => SOCIAL_NAMES[k]).join(", ") || "orden normal"} | ${i.unit[0]} por ${i.highTicket ? "mes" : "semana"}: ${ranges.join(", ")} |`,
  );
}

const count = (a, short) => visibleScenes(a, short).length;
const samples = [
  ["Restaurante, una ubicación, con página", { ind: "food", multi: "no", web: "yes", ch: ["whatsapp"] }],
  ["Tienda de laptops, varias sucursales, con página", { ind: "tech", multi: "yes", web: "yes", ch: ["whatsapp"] }],
  ["Constructora, sin página ni WhatsApp", { ind: "contractor", multi: "no", web: "no", ch: ["phone"] }],
  ["Inmobiliaria, varias oficinas, con página", { ind: "realestate", multi: "yes", web: "yes", ch: ["phone"] }],
];
lines.push("", "## Cuántas pantallas ve cada quien", "", "| Ejemplo | Pública | Equipo |", "| --- | --- | --- |");
for (const [name, a] of samples) lines.push(`| ${name} | ${count(a, true)} | ${count(a, false)} |`);

const intro = readFileSync(OUT, "utf8").split(MARK)[0];
writeFileSync(OUT, `${intro}${lines.join("\n")}\n`);
console.log(`docs/encuesta-flujo.md: ${FIELDS.length} preguntas, ${SCENES.length} pantallas`);
