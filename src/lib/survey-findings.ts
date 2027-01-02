/**
 * Primer vistazo que ve el cliente al terminar la encuesta: tres puntos sacados
 * de lo que contestó.
 *
 * Reglas:
 * - Solo se afirma lo que la persona dijo. Lo que no contestó no se supone.
 * - Nunca incluye precio, nivel ni una calificación del cliente.
 * - Cada punto dice qué pasa y por qué importa, en palabras de dueño de negocio.
 */
import {
  hasAnswer,
  FIELDS,
  industryOf,
  type Answers,
  type Location,
  type Txt,
} from "./survey-data";
import { LISTING_NAMES } from "./survey-industries";

export type Finding = { id: string; title: Txt; text: Txt };
type Candidate = Finding & { weight: number };

const list = (a: Answers, id: string): string[] =>
  Array.isArray(a[id]) ? (a[id] as string[]) : [];

/** Metas que hacen más importante cada punto. */
const HELPS: Record<string, readonly string[]> = {
  load: ["slow", "nights", "visits", "new", "low"],
  google: ["visits", "new", "find", "leads", "brand", "slow", "book"],
  website: ["online", "brand", "leads", "direct"],
  reply: ["close", "leads", "auto", "book", "noshow"],
  booking: ["book", "slow", "noshow", "back", "direct"],
  ecommerce: ["online", "stock"],
  commissions: ["direct"],
  referrals: ["leads", "new", "slow"],
  menu: ["direct", "slow"],
  inventory: ["stock", "leads"],
  quotes: ["leads", "auto"],
};

function loadFinding(a: Answers): Candidate | undefined {
  const best = industryOf(a).load.best;
  const places = a.multi === "yes" ? ((a.br as Location[]) ?? []) : [];
  const measured = places.filter((l) => l.c != null) as (Location & { c: number })[];
  if (measured.length > 1) {
    const sorted = [...measured].sort((x, y) => x.c - y.c);
    const low = sorted[0];
    const high = sorted[sorted.length - 1];
    if (high.c - low.c >= 15) {
      const lowName = low.n.trim();
      const highName = high.n.trim();
      return {
        id: "load",
        weight: 9,
        title: best
          ? [
              `${lowName || "Una ubicación"} va al ${low.c}% de su mejor mes`,
              `${lowName || "One location"} is at ${low.c}% of its best month`,
            ]
          : [
              `${lowName || "Una ubicación"} tiene ${100 - low.c}% libre`,
              `${lowName || "One location"} has ${100 - low.c}% still open`,
            ],
        text: [
          `${highName || "La más fuerte"} va al ${high.c}%. Enfocar el esfuerzo en la más floja puede rendir más que repartirlo parejo.`,
          `${highName || "Your strongest one"} is at ${high.c}%. Focusing on the slower one can pay off more than splitting the effort.`,
        ],
      };
    }
  }
  const values = measured.length ? measured.map((l) => l.c) : a.cap != null ? [Number(a.cap)] : [];
  if (!values.length) return undefined;
  const value = Math.round(values.reduce((sum, v) => sum + v, 0) / values.length);
  if (best) {
    if (value >= 85) return undefined;
    return {
      id: "load",
      weight: value < 70 ? 8 : 5,
      title: [
        `Un mes normal es ${value}% de su mejor mes`,
        `A normal month is ${value}% of your best one`,
      ],
      text: [
        "Ya vendieron más que esto. Vale la pena ver qué fue distinto ese mes y repetirlo.",
        "You've sold more than this before. It's worth finding what was different that month and repeating it.",
      ],
    };
  }
  if (value >= 85)
    return {
      id: "load",
      weight: 9.5,
      title: ["Ya casi no les cabe más", "You're almost out of room"],
      text: [
        `Van al ${value}%. Traer más gente ayuda poco: conviene que cada venta valga más o preparar el siguiente paso.`,
        `You're at ${value}%. Bringing in more people won't help much: better to make each sale worth more or plan the next step.`,
      ],
    };
  return {
    id: "load",
    weight: value < 60 ? 9 : 6,
    title: [`Tienen ${100 - value}% libre`, `You have ${100 - value}% still open`],
    text: [
      "Pueden vender más con lo que ya tienen, sin ampliar. Lo primero es llenar esos espacios.",
      "You can sell more with what you already have, without expanding. Filling those gaps comes first.",
    ],
  };
}

function candidates(a: Answers): Candidate[] {
  const out: Candidate[] = [];
  const add = (id: string, weight: number, title: Txt, text: Txt) =>
    out.push({ id, weight, title, text });
  const industry = industryOf(a);
  const load = loadFinding(a);
  if (load) out.push(load);

  if (a.gbp === "no")
    add(
      "google",
      8.5,
      ["No tienen ficha de Google", "You don't have a Google profile"],
      [
        "Cuando alguien busca cerca, aparecen otros. Es gratis y de lo más rápido de arreglar.",
        "When someone searches nearby, others show up. It's free and one of the quickest things to fix.",
      ],
    );
  if (a.gbp === "unsure")
    add(
      "google",
      6.5,
      ["No es seguro que aparezcan en Google Maps", "You may not be on Google Maps"],
      [
        "Es lo primero que vamos a revisar. Si la ficha existe, hay que reclamarla y ponerla al día.",
        "It's the first thing we'll check. If the profile exists, it needs to be claimed and updated.",
      ],
    );

  if (a.web === "no" || a.web === "wip")
    add(
      "website",
      7.5,
      a.web === "no"
        ? ["No tienen página propia", "You don't have your own website"]
        : ["Su página sigue en construcción", "Your website is still in progress"],
      [
        "Hoy dependen de redes y plataformas de otros para que los conozcan y les compren.",
        "Right now you depend on other people's platforms to be found and to sell.",
      ],
    );

  if (a.reply === "c" || a.reply === "d")
    add(
      "reply",
      a.reply === "d" ? 8 : 6,
      a.reply === "d"
        ? ["Tardan un día o más en contestar", "It takes you a day or more to reply"]
        : ["Contestan hasta el final del día", "Replies can take all day"],
      [
        "Mientras esperan, muchos le preguntan a alguien más. Una respuesta automática ayuda desde el primer día.",
        "While they wait, many ask someone else. An automatic reply helps from day one.",
      ],
    );

  if (a.book === "no")
    add(
      "booking",
      6.8,
      ["No se puede reservar en línea", "People can't book online"],
      [
        "Quien los busca de noche o en su día de descanso no tiene cómo apartar su lugar.",
        "Anyone who finds you at night or on your day off has no way to save a spot.",
      ],
    );

  const shop = list(a, "ecom");
  if (shop.includes("none"))
    add(
      "ecommerce",
      6,
      ["No venden en línea", "You don't sell online"],
      [
        "Su tienda solo vende cuando está abierta y a quien pasa cerca.",
        "Your store only sells when it's open and to people who are nearby.",
      ],
    );
  else if (shop.length && !shop.includes("own"))
    add(
      "ecommerce",
      5.5,
      [
        "Venden en línea solo en plataformas de otros",
        "You only sell online through other platforms",
      ],
      [
        "Una tienda propia les permite quedarse con el contacto del cliente para venderle otra vez.",
        "With your own store, you keep the customer's contact and can sell to them again.",
      ],
    );

  const origin = list(a, "origin");
  if (
    ["delivery", "travelsites", "tourapps"].some((x) => origin.includes(x)) &&
    list(a, "goal").includes("direct")
  )
    add(
      "commissions",
      7,
      ["Una parte de sus ventas paga comisión", "Part of your sales pays a commission"],
      [
        "Conviene mover poco a poco a esos clientes a un canal directo, empezando por los que ya regresan.",
        "It pays to move those customers to a direct channel little by little, starting with the ones who come back.",
      ],
    );
  if (origin.length && origin.every((x) => ["ref", "repeat"].includes(x)))
    add(
      "referrals",
      6.5,
      ["Dependen de que los recomienden", "You depend on word of mouth"],
      [
        "Es muy buena señal, pero no se puede encender cuando hace falta. Falta un canal que sí controlen.",
        "That's a great sign, but you can't switch it on when you need it. You need a channel you control.",
      ],
    );

  if (a.menu === "no" || a.menu === "old")
    add(
      "menu",
      6.2,
      a.menu === "no"
        ? ["Su menú no está en línea", "Your menu isn't online"]
        : ["Su menú en línea no está al día", "Your online menu is out of date"],
      [
        "Mucha gente lo ve antes de decidir a dónde ir. Es un arreglo chico que se nota pronto.",
        "Many people look at it before deciding where to go. It's a small fix that shows quickly.",
      ],
    );

  if (a.inv === "no" || a.inv === "some")
    add(
      "inventory",
      6,
      a.ind === "dealer"
        ? ["No todos sus autos están en su página", "Not all your cars are on your website"]
        : [
            "No todas sus propiedades están en su página",
            "Not all your listings are on your website",
          ],
      [
        "Cuando alguien compara en un portal, ve también a la competencia. En su página, solo a ustedes.",
        "When people compare on a portal, they also see your competitors. On your website, they only see you.",
      ],
    );

  const quote = list(a, "quote");
  if (quote.length && !quote.includes("form") && !quote.includes("msg"))
    add(
      "quotes",
      5.2,
      ["Pedir informes depende de una llamada", "Asking for information depends on a phone call"],
      [
        "A muchos les resulta más fácil escribir. Un formulario corto recibe interesados a cualquier hora.",
        "Many people find it easier to write. A short form takes inquiries at any hour.",
      ],
    );

  // La pregunta se contestó, pero ninguna de las plataformas de su giro quedó marcada.
  const listed = list(a, "list");
  const missing = industry.listings.filter((x) => !listed.includes(x)).slice(0, 2);
  if (listed.length && missing.length === 2)
    add(
      "listings",
      4.5,
      [
        `No marcaron ${LISTING_NAMES[missing[0]]} ni ${LISTING_NAMES[missing[1]]}`,
        `You didn't mark ${LISTING_NAMES[missing[0]]} or ${LISTING_NAMES[missing[1]]}`,
      ],
      [
        "Son lugares donde la gente compara opciones de su giro. Revisaremos cuáles sí les convienen.",
        "People compare options in your industry there. We'll check which ones make sense for you.",
      ],
    );

  if (a.ads === "past")
    add(
      "ads",
      4,
      ["Ya probaron la publicidad y la dejaron", "You tried advertising and stopped"],
      [
        "Antes de volver a invertir, conviene revisar qué falló: el anuncio, la oferta o el seguimiento.",
        "Before investing again, it's worth checking what failed: the ad, the offer or the follow-up.",
      ],
    );
  if (a.trend === "up")
    add(
      "growing",
      3,
      ["Vienen creciendo", "You're growing"],
      [
        "Es buen momento para ordenar lo que ya funciona y apoyarse en eso.",
        "It's a good time to organize what already works and build on it.",
      ],
    );
  if (a.clang === "both" || a.clang === "other")
    add(
      "languages",
      2.5,
      ["Atienden en más de un idioma", "You serve customers in more than one language"],
      [
        "Es una ventaja que debe verse en su página, sus fichas y sus anuncios.",
        "It's an advantage that should show on your website, listings and ads.",
      ],
    );
  return out;
}

/** Los puntos más útiles para esta persona, con más peso a los que ayudan a su meta. */
export function findingsFor(a: Answers, max = 3): Finding[] {
  const goals = list(a, "goal");
  return candidates(a)
    .map((c) => ({
      ...c,
      weight: c.weight + (HELPS[c.id]?.some((g) => goals.includes(g)) ? 3 : 0),
    }))
    .sort((x, y) => y.weight - x.weight)
    .slice(0, max)
    .map(({ id, title, text }) => ({ id, title, text }));
}

/** Meta en palabras de su giro, para abrir el resultado con ella. */
export function goalLabels(a: Answers): Txt[] {
  const field = FIELDS.find((f) => f.id === "goal");
  if (!field || !hasAnswer(field, a)) return [];
  const chosen = list(a, "goal");
  return industryOf(a)
    .goals.filter(([id]) => chosen.includes(id))
    .map(([, es, en]) => [es, en]);
}
