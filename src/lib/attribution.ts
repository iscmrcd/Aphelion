/**
 * First-touch attribution for the current tab.
 *
 * The root route's search validator keeps only `lang`, so utm_* parameters
 * disappear on the first client-side navigation. This captures them once, on
 * the landing page, before that happens, and keeps them in sessionStorage so
 * a diagnostic finished three pages later still knows which ad it came from.
 *
 * Only the presence of a click id is recorded (meta / google), never the id
 * itself: it is enough to tell paid from organic and it identifies nobody.
 */

const KEY = "aphelion.attribution";
/**
 * Last non-direct touch, kept 30 days in localStorage. sessionStorage dies with
 * the tab: someone who clicks an ad, closes it and comes back typing the URL
 * two days later would otherwise show up as "direct".
 */
const LAST_KEY = "aphelion.attribution.last";
const LAST_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export type Attribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  click_source?: "meta" | "google";
  landing_path?: string;
  referrer?: string;
};

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

const clip = (v: string | null | undefined, max = 200) => (v ? v.trim().slice(0, max) : undefined);

/** Call once on mount. Keeps the first touch; later pages never overwrite it. */
export function captureAttribution() {
  if (typeof window === "undefined") return;
  try {
    if (window.sessionStorage.getItem(KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const a: Attribution = {};
    for (const k of UTM_KEYS) {
      const v = clip(params.get(k));
      if (v) a[k] = v;
    }
    if (params.has("fbclid")) a.click_source = "meta";
    else if (params.has("gclid") || params.has("gbraid") || params.has("wbraid"))
      a.click_source = "google";
    a.landing_path = clip(window.location.pathname, 300);
    // Only the referring site, not the full URL, which can carry personal data.
    if (document.referrer) {
      try {
        const host = new URL(document.referrer).hostname;
        if (host && host !== window.location.hostname) a.referrer = clip(host, 120);
      } catch {
        // Malformed referrer: ignore.
      }
    }
    window.sessionStorage.setItem(KEY, JSON.stringify(a));
    if (a.utm_source || a.click_source || a.referrer) {
      try {
        window.localStorage.setItem(LAST_KEY, JSON.stringify({ ...a, at: Date.now() }));
      } catch {
        // Optional.
      }
    }
  } catch {
    // Storage blocked (private mode, strict settings): attribution is optional.
  }
}

export function readAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Attribution) : {};
  } catch {
    return {};
  }
}

/** One line for the lead email, e.g. "meta · facebook / paid · clinicas-sept". */
export function describeAttribution(a: Attribution): string {
  const parts = [
    a.click_source,
    [a.utm_source, a.utm_medium].filter(Boolean).join(" / "),
    a.utm_campaign,
    a.utm_content,
  ].filter(Boolean);
  const origin = parts.length
    ? parts.join(" · ")
    : a.referrer
      ? `referido: ${a.referrer}`
      : "directo u orgánico";
  return a.landing_path ? `${origin} (entrada: ${a.landing_path})` : origin;
}

/** Previous non-direct touch in the last 30 days, if any. */
export function readLastTouch(): Attribution | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(LAST_KEY);
    if (!raw) return null;
    const { at, ...a } = JSON.parse(raw) as Attribution & { at?: number };
    return typeof at === "number" && Date.now() - at < LAST_TTL_MS ? a : null;
  } catch {
    return null;
  }
}

const AI_REFERRERS: [RegExp, string][] = [
  [/(^|\.)chatgpt\.com$|(^|\.)openai\.com$/, "ChatGPT"],
  [/(^|\.)perplexity\.ai$/, "Perplexity"],
  [/^gemini\.google\.com$|^bard\.google\.com$/, "Gemini"],
  [/(^|\.)claude\.ai$/, "Claude"],
  [/^copilot\.microsoft\.com$/, "Copilot"],
];

const has = (v: string | undefined, re: RegExp) => !!v && re.test(v.toLowerCase());

/**
 * Plain-language channel for the lead email: "Google Ads (pagado)",
 * "Meta Ads (pagado)", "ChatGPT", "Google orgánico", "Directo"…
 *
 * fbclid alone cannot separate an ad from an organic Facebook/Instagram link
 * (Meta adds it to every outbound click), so without utm_* it says so instead
 * of guessing.
 */
export function classifyAttribution(a: Attribution): string {
  const src = a.utm_source?.toLowerCase() || "";
  const med = a.utm_medium?.toLowerCase() || "";
  const ref = a.referrer?.toLowerCase() || "";
  const paidMedium = /cpc|ppc|paid|ads?$|display|cpm|retarget/.test(med);
  const metaSrc = /facebook|^fb$|instagram|^ig$|meta/.test(src);

  if (a.click_source === "google" || (paidMedium && /google|adwords/.test(src)))
    return "Google Ads (pagado)";
  if (metaSrc && paidMedium) return "Meta Ads (pagado)";
  if (a.click_source === "meta")
    return paidMedium || metaSrc
      ? "Meta Ads (pagado)"
      : "Facebook / Instagram (anuncio o publicación, sin UTM)";
  if (has(src, /chatgpt|openai/)) return "ChatGPT";
  for (const [re, label] of AI_REFERRERS) if (re.test(ref)) return label;
  if (src) return `Campaña: ${[a.utm_source, a.utm_medium].filter(Boolean).join(" / ")}`;
  if (/(^|\.)google\./.test(ref)) return "Google orgánico (búsqueda o Maps)";
  if (/(^|\.)bing\.com$|duckduckgo|yahoo\./.test(ref)) return `Búsqueda orgánica (${ref})`;
  if (/facebook\.com$|instagram\.com$|fb\.me$/.test(ref)) return "Facebook / Instagram orgánico";
  if (/whatsapp|wa\.me/.test(ref)) return "WhatsApp";
  if (/linkedin|lnkd\.in/.test(ref)) return "LinkedIn";
  if (/tiktok/.test(ref)) return "TikTok";
  if (ref) return `Referido: ${ref}`;
  return "Directo (escribió la URL, favorito o app sin referrer)";
}

/** Channel + detail for the contact form, using the previous touch when this visit is direct. */
export function leadAttribution(): { channel: string; detail: string } {
  const now = readAttribution();
  const nowChannel = classifyAttribution(now);
  const direct = !now.utm_source && !now.click_source && !now.referrer;
  const last = direct ? readLastTouch() : null;
  if (last) {
    return {
      channel: `${classifyAttribution(last)} (regresó directo después)`,
      detail: describeAttribution(last),
    };
  }
  return { channel: nowChannel, detail: describeAttribution(now) };
}
