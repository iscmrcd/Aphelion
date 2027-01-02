/**
 * Genera docs/encuesta-flujo.md a partir de src/lib/survey-data.ts y
 * survey-industries.ts, para leer y discutir la encuesta sin abrir el código.
 *
 * Uso: bun scripts/survey-flow.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  FIELDS,
  hintOf,
  optionsOf,
  questionOf,
  SCENES,
  SECTIONS,
  visibleScenes,
} from "../src/lib/survey-data.ts";
import {
  INDUSTRIES,
  LISTING_NAMES,
  SOCIAL_NAMES,
  SOURCE_NAMES,
} from "../src/lib/survey-industries.ts";

const OUT = fileURLToPath(new URL("../docs/encuesta-flujo.md", import.meta.url));
const MARK = "<!-- GENERADO: no editar a mano desde aquí -->";
const TYPES = {
  one: "una opción",
  many: "varias opciones",
  text: "texto corto",
  area: "texto largo",
  cap: "barra de 0 a 100%",
  br: "lista de ubicaciones, cada una con su barra de 0 a 100%",
  pair: "calificación y número de reseñas",
};
const byId = Object.fromEntries(FIELDS.map((f) => [f.id, f]));
const BY_INDUSTRY = ["ind", "goal", "push", "multi", "cap", "br", "origin", "list", "vol"];

const label = (id, value) => {
  if (id === "ind") return INDUSTRIES[value]?.name[0] ?? value;
  return optionsOf(byId[id], {}).find((o) => o[0] === value)?.[1] ?? value;
};
const condition = (c) =>
  Object.entries(c)
    .map(([id, values]) => `\`${id}\` es ${values.map((v) => label(id, v)).join(" / ")}`)
    .join(" y ");
const pair = (o) => (o[1] === o[2] ? o[1] : `${o[1]} (${o[2]})`);

const lines = [MARK, "", "## Recorrido completo", ""];
lines.push(
  "**Pública** = sale en `/encuesta` y `/survey`. **Solo equipo** = solo en la versión larga que se llena en persona. Donde dice *según el giro*, se muestra el texto del giro Otro y los demás están en la sección Giros.",
);
SECTIONS.forEach((section, i) => {
  lines.push("", `### ${section[0]} / ${section[1]}`, "");
  SCENES.filter((s) => s.section === i).forEach((s, k) => {
    lines.push(`**Pantalla ${i + 1}.${k + 1}**${s.title ? `: ${s.title[0]} / ${s.title[1]}` : ""}`, "");
    for (const f of s.fields) {
      const q = questionOf(f, {});
      const varies = BY_INDUSTRY.includes(f.id);
      const tags = [
        f.short ? "Pública" : "Solo equipo",
        TYPES[f.type],
        f.max && `máximo ${f.max}`,
        f.required && "obligatoria",
        varies && f.id !== "ind" && "según el giro",
      ];
      lines.push(`- \`${f.id}\` **${q[0]}** / ${q[1]}`);
      lines.push(`  - ${tags.filter(Boolean).join(" · ")}`);
      const hint = hintOf(f, {});
      if (hint) lines.push(`  - Ayuda: ${hint[0]}`);
      if (f.when) lines.push(`  - Aparece si ${condition(f.when)}`);
      if (f.unless) lines.push(`  - No aparece si ${condition(f.unless)}`);
      const list = optionsOf(f, {});
      if (list.length && !varies) lines.push(`  - Opciones: ${list.map(pair).join(" · ")}`);
    }
    lines.push("");
  });
});

const screens = (ind, short) =>
  visibleScenes({ ind, multi: "yes", web: "yes", ch: ["whatsapp"] }, short).length;

lines.push("## Giros", "");
for (const [id, i] of Object.entries(INDUSTRIES)) {
  lines.push(
    `### ${i.name[0]} / ${i.name[1]} (\`${id}\`)`,
    "",
    `- **Metas:** ${i.goals.map(pair).join(" · ")}`,
    `- **Qué tan llenos están:** ${i.load.question[0]} ${i.load.hint[0]} / ${i.load.question[1]} ${i.load.hint[1]}`,
    `- **Más de una ubicación:** ${i.places[0]} / ${i.places[1]}`,
    `- **De dónde llegan sus clientes:** ${i.sources.map((k) => SOURCE_NAMES[k][0]).join(" · ")}`,
    `- **Plataformas:** ${i.listings.map((k) => LISTING_NAMES[k]).join(", ")}`,
    `- **Redes que van primero:** ${i.social.map((k) => SOCIAL_NAMES[k]).join(", ") || "orden normal"}`,
    `- **Ejemplo de qué vender más:** ${i.example[0]}`,
    `- **Pantallas:** ${screens(id, true)} en la pública, ${screens(id, false)} con el equipo`,
    "",
  );
}

const intro = readFileSync(OUT, "utf8").split(MARK)[0];
writeFileSync(OUT, `${intro}${lines.join("\n")}`);
const counts = Object.keys(INDUSTRIES).map((id) => screens(id, true));
console.log(
  `docs/encuesta-flujo.md: ${FIELDS.length} preguntas, ${counts.length} giros, de ${Math.min(...counts)} a ${Math.max(...counts)} pantallas en la pública`,
);
