import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Briefcase,
  Building2,
  Car,
  Dumbbell,
  Factory,
  GraduationCap,
  Hammer,
  Laptop,
  Leaf,
  MessageCircle,
  PartyPopper,
  Plus,
  Scissors,
  Send,
  Shapes,
  ShoppingBag,
  Stethoscope,
  Truck,
  Utensils,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { AphelionLogo } from "@/components/Brand";
import { leadAttribution } from "@/lib/attribution";
import { languageHref, useLang } from "@/lib/i18n";
import { submitLead } from "@/lib/notify-server";
import {
  answersText,
  answerText,
  capacityWord,
  cleanAnswers,
  encodeAnswers,
  FIELDS,
  hasAnswer,
  industryOf,
  isVisible,
  optionLabel,
  optionsOf,
  pick,
  questionOf,
  SECTIONS,
  visibleScenes,
  type Answers,
  type AnswerValue,
  type DetailMap,
  type Field,
  type Location,
  type Rating,
  type Scene,
  type Txt,
} from "@/lib/survey-data";
import { createDotField, type DotField } from "./dot-field";
import "./survey.css";

/**
 * Encuesta de una pregunta por pantalla para /encuesta y /survey.
 *
 * Las preguntas, su orden y sus condiciones viven en src/lib/survey-data.ts.
 * Aquí solo se dibujan, se guarda el borrador en el navegador y se envían por
 * el mismo camino que el formulario de contacto (submitLead).
 */

const DRAFT_KEY = "aphelion.survey";
const WHATSAPP = "https://wa.me/526461293352?text=";
const ADVANCE_MS = 340;
/** Un cambio cuenta como toque si hubo pointerdown hace menos de esto; con teclado no avanza solo. */
const TAP_MS = 900;
/** Lo que se ve primero en el correo; las respuestas completas van después. */
const SUMMARY_IDS = ["cap", "br", "push", "web", "ads", "goal", "pace", "start", "extra"];

const ICONS: Record<string, LucideIcon> = {
  food: Utensils,
  truck: Truck,
  dispensary: Leaf,
  health: Stethoscope,
  beauty: Scissors,
  fitness: Dumbbell,
  contractor: Hammer,
  realestate: Building2,
  tech: Laptop,
  retail: ShoppingBag,
  auto: Car,
  hotel: BedDouble,
  events: PartyPopper,
  pro: Briefcase,
  industry: Factory,
  edu: GraduationCap,
  other: Shapes,
};

type Phase = "form" | "sending" | "failed" | "done";
type Draft = { a: Answers; at: string; captureId: string };

const sceneId = (s: Scene) => s.fields[0].id;
const validReach = (v: string) =>
  /^\S+@\S+\.\S+$/.test(v.trim()) || v.replace(/\D/g, "").length >= 7;
const newLocations = (): Location[] => [
  { n: "", c: null, m: true },
  { n: "", c: null, m: false },
];

export function Survey() {
  const { lang } = useLang();
  const t = (es: string, en: string) => (lang === "es" ? es : en);
  const [a, setA] = useState<Answers>({});
  /** Primer campo de la pantalla actual. Vacío = portada. */
  const [at, setAt] = useState("");
  const [back, setBack] = useState(false);
  const [phase, setPhase] = useState<Phase>("form");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reached, setReached] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<DotField | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const captureId = useRef("");
  const tap = useRef(0);
  const atRef = useRef(at);
  atRef.current = at;

  const scenes = visibleScenes(a, true);
  const index = Math.max(
    0,
    scenes.findIndex((s) => sceneId(s) === at),
  );
  const scene = scenes[index];
  const last = index === scenes.length - 1;
  const onCover = !at || phase === "done";

  useEffect(() => {
    if (canvasRef.current) fieldRef.current = createDotField(canvasRef.current);
    try {
      const d = JSON.parse(window.localStorage.getItem(DRAFT_KEY) ?? "null") as Draft | null;
      if (d?.a) {
        setA(d.a);
        setAt(d.at ?? "");
        captureId.current = d.captureId ?? "";
      }
    } catch {
      // Sin almacenamiento la encuesta funciona igual, solo que no recuerda.
    }
    if (!captureId.current) captureId.current = crypto.randomUUID();
    return () => fieldRef.current?.destroy();
  }, []);

  useEffect(() => {
    fieldRef.current?.orbit(onCover);
    const quiet = at === "cap" || at === "br";
    fieldRef.current?.glow(onCover ? 0.5 : quiet ? -0.6 : index / scenes.length);
  }, [onCover, at, index, scenes.length]);

  const section = scene?.section ?? 0;
  useEffect(() => {
    if (at) setReached((r) => Math.max(r, section));
  }, [at, section]);

  useEffect(() => {
    if (!at) return;
    window.scrollTo(0, 0);
    titleRef.current?.focus({ preventScroll: true });
  }, [at]);

  function save(next: Answers, where = atRef.current) {
    setA(next);
    try {
      const draft: Draft = { a: next, at: where, captureId: captureId.current };
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      // Opcional.
    }
  }

  function goTo(id: string, answers: Answers, backwards = false) {
    setBack(backwards);
    setErrors({});
    setPhase("form");
    setAt(id);
    save(answers, id);
  }

  function findErrors(s: Scene, answers: Answers) {
    const found: Record<string, string> = {};
    for (const f of s.fields) {
      if (!f.required || !isVisible(f, answers, true)) continue;
      if (!hasAnswer(f, answers))
        found[f.id] =
          f.type === "one"
            ? t("Elige una opción para continuar.", "Choose an option to continue.")
            : t("Escribe este dato para continuar.", "Fill this in to continue.");
      else if (f.id === "reach" && !validReach(String(answers.reach)))
        found[f.id] = t("Revisa el teléfono o correo.", "Check the phone number or email.");
    }
    return found;
  }

  function next(answers = a) {
    const list = visibleScenes(answers, true);
    const i = list.findIndex((s) => sceneId(s) === atRef.current);
    const found = findErrors(list[i], answers);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.querySelector<HTMLInputElement>(`[data-field="${first}"] input`)?.focus();
      return;
    }
    if (i < list.length - 1) return goTo(sceneId(list[i + 1]), answers);
    // Con la barra de secciones se puede llegar al final sin lo obligatorio.
    const pending = list.find((s) => Object.keys(findErrors(s, answers)).length);
    if (pending) {
      goTo(sceneId(pending), answers, true);
      setErrors(findErrors(pending, answers));
      return;
    }
    void send(answers);
  }

  function previous() {
    goTo(index > 0 ? sceneId(scenes[index - 1]) : "", a, true);
  }

  function choose(f: Field, value: AnswerValue) {
    const answers = { ...a, [f.id]: value };
    save(answers);
    setErrors(({ [f.id]: _, ...rest }) => rest);
    if (f.type !== "one" || last || performance.now() - tap.current > TAP_MS) return;
    const visible = scene.fields.filter((x) => isVisible(x, answers, true));
    if (!visible.every((x) => x.type === "one" && hasAnswer(x, answers))) return;
    const here = at;
    window.setTimeout(() => {
      if (atRef.current === here) next(answers);
    }, ADVANCE_MS);
  }

  async function send(answers: Answers) {
    const final = cleanAnswers(answers);
    const reach = String(final.reach);
    const isEmail = reach.includes("@");
    setPhase("sending");
    let source = { channel: "", detail: "" };
    try {
      source = leadAttribution();
    } catch {
      // La fuente es un extra; nunca debe frenar el envío.
    }
    try {
      const result = await submitLead({
        data: {
          source: "contact-form",
          captureId: captureId.current,
          name: String(final.who),
          company: String(final.name),
          email: isEmail ? reach : "",
          phone: isEmail ? "" : reach,
          industry: String(final.indx ?? pick(industryOf(final).name, "es")),
          service: "Diagnóstico digital (encuesta)",
          message: FIELDS.filter((f) => SUMMARY_IDS.includes(f.id) && hasAnswer(f, final))
            .map((f) => `${pick(questionOf(f, final), "es")} ${answerText(f, final, "es")}`)
            .join("\n"),
          transcript: `${answersText(final, "es")}\n\nCódigo para el panel:\n${encodeAnswers(final, lang)}`,
          channel: source.channel,
          channelDetail: source.detail,
          path: window.location.pathname,
        },
      });
      if (!result?.ok) return setPhase("failed");
      setPhase("done");
      window.scrollTo(0, 0);
      try {
        window.localStorage.removeItem(DRAFT_KEY);
      } catch {
        // Opcional.
      }
    } catch {
      setPhase("failed");
    }
  }

  const ready = scene?.fields.some((f) => isVisible(f, a, true) && (f.required || hasAnswer(f, a)));
  const whatsapp =
    WHATSAPP +
    encodeURIComponent(
      phase === "done"
        ? t(
            `Hola Aphelion, soy ${a.who} de ${a.name}. Acabo de contestar la encuesta.`,
            `Hi Aphelion, I'm ${a.who} from ${a.name}. I just completed the survey.`,
          )
        : `${answersText(cleanAnswers(a), lang)}\n\n${encodeAnswers(cleanAnswers(a), lang)}`,
    );

  return (
    <div
      className="svy"
      onPointerDown={(e) => {
        tap.current = performance.now();
        if ((e.target as Element).closest(".op, .btn, .mx"))
          fieldRef.current?.ping(e.clientX, e.clientY);
      }}
    >
      <canvas ref={canvasRef} className="svy-field" aria-hidden="true" />
      {onCover ? (
        <main className="hero">
          <header>
            <Link to="/" search={{ lang }} aria-label={t("Ir al inicio", "Go to the home page")}>
              <AphelionLogo className="logo" />
            </Link>
            <LanguageSwitch />
          </header>
          {phase === "done" ? (
            <div className="tx" role="status">
              <h1>
                {t("Gracias", "Thank you")}, {String(a.who).split(" ")[0]}.
              </h1>
              <p>
                {t(
                  "Ya recibimos tus respuestas. Vamos a preparar tu diagnóstico y te buscamos en",
                  "We have your answers. We'll prepare your review and reach you at",
                )}{" "}
                {String(a.reach)}.
              </p>
              <div className="a">
                <a className="btn p" href={whatsapp} target="_blank" rel="noopener noreferrer">
                  {t("Escríbenos por WhatsApp", "Message us on WhatsApp")}
                  <MessageCircle className="ic" />
                </a>
                <Link className="btn" to="/trabajo" search={{ lang }}>
                  {t("Ver nuestro trabajo", "See our work")}
                </Link>
              </div>
            </div>
          ) : (
            <div className="tx">
              <h1>
                {t(
                  "Veamos cómo está tu negocio en internet.",
                  "Let's see how your business looks online.",
                )}
              </h1>
              <p>
                {t(
                  "Unas preguntas, casi todas de un toque. Toma unos 3 minutos y con eso preparamos tu diagnóstico.",
                  "A few questions, mostly one tap each. It takes about 3 minutes and we use it to prepare your review.",
                )}
              </p>
              <div className="a">
                <button
                  type="button"
                  className="btn p"
                  onClick={() => goTo(sceneId(visibleScenes(a, true)[0]), a)}
                >
                  {Object.keys(a).length ? t("Continuar", "Continue") : t("Empezar", "Start")}
                  <ArrowRight className="ic" />
                </button>
              </div>
            </div>
          )}
        </main>
      ) : (
        <form
          className="fm"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (phase !== "sending") next();
          }}
        >
          <header className="fh">
            <AphelionLogo className="logo" />
            <Progress
              scenes={scenes}
              index={index}
              reached={Math.max(reached, section)}
              onJump={(id, backwards) => goTo(id, a, backwards)}
            />
            <LanguageSwitch />
          </header>
          <main key={at} className={back ? "sc b" : "sc"}>
            <div>
              <h1 ref={titleRef} tabIndex={-1}>
                {pick(scene.title ?? questionOf(scene.fields[0], a), lang)}
              </h1>
              {!scene.title && scene.fields[0].hint && (
                <p className="hp">{pick(scene.fields[0].hint, lang)}</p>
              )}
            </div>
            {scene.fields
              .filter((f) => isVisible(f, a, true))
              .map((f) => (
                <FieldBlock
                  key={f.id}
                  field={f}
                  lead={!scene.title && f === scene.fields[0]}
                  answers={a}
                  error={errors[f.id]}
                  onChange={(value) => choose(f, value)}
                  onDetails={(value) => save({ ...a, [`${f.id}D`]: value })}
                />
              ))}
            {last && (
              <p className="nt">
                {t(
                  "Usamos tus datos solo para preparar tu diagnóstico y contactarte.",
                  "We only use your details to prepare your review and contact you.",
                )}{" "}
                <Link to="/privacidad" search={{ lang }} target="_blank">
                  {t("Aviso de privacidad", "Privacy notice")}
                </Link>
              </p>
            )}
            {phase === "failed" && (
              <div className="bk" role="alert">
                <p className="er">
                  {t(
                    "No pudimos enviarlas. Tus respuestas siguen aquí: inténtalo de nuevo o mándalas por WhatsApp.",
                    "We couldn't send them. Your answers are still here: try again or send them on WhatsApp.",
                  )}
                </p>
                <a className="btn" href={whatsapp} target="_blank" rel="noopener noreferrer">
                  {t("Mandar por WhatsApp", "Send on WhatsApp")}
                  <MessageCircle className="ic" />
                </a>
              </div>
            )}
          </main>
          <footer className="fn">
            <button
              type="button"
              className="btn rd"
              onClick={previous}
              aria-label={t("Atrás", "Back")}
            >
              <ArrowLeft className="ic" />
            </button>
            <span className="ky">{t("Enter para continuar", "Press Enter to continue")}</span>
            <button
              className={ready || last ? "btn p" : "btn"}
              disabled={phase === "sending"}
              aria-live="polite"
            >
              {phase === "sending"
                ? t("Enviando…", "Sending…")
                : last
                  ? t("Enviar", "Send")
                  : ready
                    ? t("Continuar", "Continue")
                    : t("Saltar", "Skip")}
              {last ? <Send className="ic" /> : <ArrowRight className="ic" />}
            </button>
          </footer>
        </form>
      )}
    </div>
  );
}

function LanguageSwitch() {
  const { lang, setLang } = useLang();
  const location = useRouterState({ select: (s) => s.location });
  return (
    <div className="lg">
      {(["en", "es"] as const).map((l) => (
        <a
          key={l}
          href={languageHref(location.pathname, location.searchStr, "", l)}
          hrefLang={l === "es" ? "es-MX" : "en"}
          aria-label={l === "en" ? "Switch to English" : "Cambiar a español"}
          aria-current={lang === l ? "true" : undefined}
          onClick={(e) => {
            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            setLang(l);
          }}
        >
          {l.toUpperCase()}
        </a>
      ))}
    </div>
  );
}

function Progress({
  scenes,
  index,
  reached,
  onJump,
}: {
  scenes: Scene[];
  index: number;
  reached: number;
  onJump: (id: string, backwards: boolean) => void;
}) {
  const { lang } = useLang();
  const current = scenes[index].section;
  return (
    <ol className="sg">
      {SECTIONS.map((name, i) => {
        const own = scenes.filter((s) => s.section === i);
        if (!own.length) return null;
        const done = scenes.filter((s, k) => s.section === i && k < index).length;
        const share = i < current ? 1 : i > current ? 0 : (done + 0.5) / own.length;
        return (
          <li key={i} aria-current={i === current ? "step" : undefined}>
            <button
              type="button"
              disabled={i > reached}
              aria-label={pick(name, lang)}
              onClick={() => onJump(sceneId(own[0]), i <= current)}
            >
              <i style={{ "--p": `${Math.round(share * 100)}%` } as CSSProperties} />
              <span>{pick(name, lang)}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

function FieldBlock({
  field: f,
  lead,
  answers: a,
  error,
  onChange,
  onDetails,
}: {
  field: Field;
  /** La primera pregunta ya es el título de la pantalla; aquí solo se repite para lectores. */
  lead: boolean;
  answers: Answers;
  error?: string;
  onChange: (value: AnswerValue) => void;
  onDetails: (value: DetailMap) => void;
}) {
  const { lang } = useLang();
  const t = (es: string, en: string) => (lang === "es" ? es : en);
  const id = `q-${f.id}`;
  const question = pick(questionOf(f, a), lang);
  const value = a[f.id];
  const errorId = error ? `${id}-error` : undefined;
  const isText = f.type === "text" || f.type === "area";

  const control = () => {
    if (f.type === "text")
      return (
        <input
          id={id}
          type="text"
          className={lead ? "xl" : undefined}
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          placeholder={f.placeholder ? pick(f.placeholder, lang) : f.id === "url" ? "www." : ""}
          aria-label={lead ? question : undefined}
          aria-invalid={!!error}
          aria-describedby={errorId}
          autoComplete={f.id === "who" ? "name" : f.id === "name" ? "organization" : "off"}
          maxLength={300}
        />
      );
    if (f.type === "area")
      return (
        <textarea
          id={id}
          rows={5}
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          aria-label={question}
          maxLength={1500}
        />
      );
    if (f.type === "cap")
      return (
        <div className={value == null ? "cp no" : "cp"}>
          <Gauge id={id} label={question} value={(value as number) ?? null} onChange={onChange} />
        </div>
      );
    if (f.type === "br")
      return <Locations value={(value as Location[]) ?? newLocations()} onChange={onChange} />;
    if (f.type === "pair") {
      const rating = (value as Rating) ?? {};
      const names = {
        r: t("Calificación", "Rating"),
        n: t("Cuántas reseñas", "Number of reviews"),
      };
      return (
        <div className="two">
          {(["r", "n"] as const).map((k) => (
            <input
              key={k}
              id={`${id}-${k}`}
              type="text"
              inputMode="decimal"
              value={rating[k] ?? ""}
              onChange={(e) => onChange({ ...rating, [k]: e.target.value })}
              placeholder={names[k]}
              aria-label={names[k]}
            />
          ))}
        </div>
      );
    }

    const options = optionsOf(f, a);
    const one = f.type === "one";
    const selected = one ? [String(value ?? "")] : ((value as string[]) ?? []);
    const layout =
      f.id === "ind" ? "ics" : one && options.length <= 4 ? "big" : options.length > 5 ? "mn2" : "";
    const toggle = (option: string, on: boolean) => {
      if (one) return onChange(option);
      // "Ninguno" no convive con las demás opciones.
      const rest = selected.filter((x) => x !== option && x !== "none");
      onChange(!on ? rest : option === "none" ? ["none"] : [...rest, option]);
    };
    return (
      <>
        <div className={`op ${layout}`} style={{ "--n": options.length } as CSSProperties}>
          {options.map((o) => {
            const Icon = f.id === "ind" ? ICONS[o[0]] : undefined;
            return (
              <label key={o[0]}>
                <input
                  type={one ? "radio" : "checkbox"}
                  id={`${id}-${o[0]}`}
                  name={id}
                  checked={selected.includes(o[0])}
                  onChange={(e) => toggle(o[0], e.target.checked)}
                />
                <span>
                  {Icon && <Icon className="ic" strokeWidth={1.6} aria-hidden="true" />}
                  <em>{optionLabel(o, lang)}</em>
                </span>
              </label>
            );
          })}
        </div>
        <Details
          field={f}
          selected={selected}
          answers={a}
          value={(a[`${f.id}D`] as DetailMap) ?? {}}
          onChange={onDetails}
        />
      </>
    );
  };

  return (
    <div className={lead ? "bk" : "bk nw"} data-field={f.id}>
      {isText ? (
        <>
          {!lead && (
            <label className="lb" htmlFor={id}>
              {question}
            </label>
          )}
          {!lead && f.hint && <p className="hp">{pick(f.hint, lang)}</p>}
          {control()}
        </>
      ) : (
        <fieldset aria-describedby={errorId}>
          <legend className={lead ? "vh" : undefined}>{question}</legend>
          {!lead && f.hint && <p className="hp">{pick(f.hint, lang)}</p>}
          {control()}
        </fieldset>
      )}
      {error && (
        <p className="er" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/** Datos por cada opción marcada; en la versión pública, solo el usuario o link de cada red. */
function Details({
  field: f,
  selected,
  answers,
  value,
  onChange,
}: {
  field: Field;
  selected: string[];
  answers: Answers;
  value: DetailMap;
  onChange: (value: DetailMap) => void;
}) {
  const { lang } = useLang();
  const columns = (f.details ?? []).filter((d) => d.short);
  if (!columns.length || !selected.length) return null;
  return (
    <div className="dt">
      {optionsOf(f, answers)
        .filter((o) => selected.includes(o[0]))
        .map((o) => (
          <div className="dr" key={o[0]}>
            <b>{optionLabel(o, lang)}</b>
            <div>
              {columns.map((d) => {
                const placeholder = pick(d.placeholder ?? ["Dato", "Detail"], lang);
                return (
                  <input
                    key={d.k}
                    type="text"
                    inputMode={d.numeric ? "decimal" : undefined}
                    autoCapitalize="off"
                    autoCorrect="off"
                    value={value[o[0]]?.[d.k] ?? ""}
                    onChange={(e) =>
                      onChange({ ...value, [o[0]]: { ...value[o[0]], [d.k]: e.target.value } })
                    }
                    placeholder={placeholder}
                    aria-label={`${optionLabel(o, lang)}: ${placeholder}`}
                  />
                );
              })}
            </div>
          </div>
        ))}
    </div>
  );
}

/** 100 puntos, cada uno vale 1%. Se arrastra con el dedo o se mueve con las flechas. */
function Gauge({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: number | null;
  onChange: (value: number) => void;
}) {
  const { lang } = useLang();
  const word: Txt =
    value == null
      ? ["Arrastra sobre los puntos. Cada uno es 1%.", "Drag across the dots. Each one is 1%."]
      : capacityWord(value);
  const drag = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const columns = Math.ceil(((e.clientX - box.left) / box.width) * 20);
    const nextValue = Math.max(0, Math.min(20, columns)) * 5;
    if (nextValue !== value) onChange(nextValue);
  };
  return (
    <>
      <output htmlFor={id}>
        <b>
          {value ?? "00"}
          <small>%</small>
        </b>
        <span>{pick(word, lang)}</span>
      </output>
      <div
        className="mx"
        style={{ "--v": value ?? 0 } as CSSProperties}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag(e);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) drag(e);
        }}
      >
        <u />
        <input
          type="range"
          id={id}
          min={0}
          max={100}
          step={5}
          value={value ?? 0}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={label}
          aria-valuetext={
            value == null ? pick(["Sin contestar", "Not answered"], lang) : `${value}%`
          }
        />
      </div>
    </>
  );
}

function Locations({
  value,
  onChange,
}: {
  value: Location[];
  onChange: (value: Location[]) => void;
}) {
  const { lang } = useLang();
  const t = (es: string, en: string) => (lang === "es" ? es : en);
  const update = (i: number, patch: Partial<Location>) =>
    onChange(value.map((l, k) => (k === i ? { ...l, ...patch } : l)));
  const remove = (i: number) => {
    const rest = value.filter((_, k) => k !== i);
    if (!rest.some((l) => l.m)) rest[0] = { ...rest[0], m: true };
    onChange(rest);
  };
  return (
    <div className="brs">
      {value.map((l, i) => (
        <div key={i} className={l.c == null ? "cp no" : "cp"}>
          <div className="hd">
            <input
              type="text"
              value={l.n}
              onChange={(e) => update(i, { n: e.target.value })}
              placeholder={t("Nombre o zona", "Name or area")}
              aria-label={`${t("Nombre o zona de la sucursal", "Location name or area")} ${i + 1}`}
              maxLength={80}
            />
            {value.length > 1 && (
              <button
                type="button"
                className="btn rd"
                onClick={() => remove(i)}
                aria-label={`${t("Quitar sucursal", "Remove location")} ${i + 1}`}
              >
                <X className="ic" />
              </button>
            )}
          </div>
          <Gauge
            id={`location-${i}`}
            label={`${t("Capacidad de la sucursal", "Location capacity")} ${i + 1}`}
            value={l.c}
            onChange={(c) => update(i, { c })}
          />
          <label className="mn">
            <input
              type="radio"
              name="main-location"
              checked={l.m}
              onChange={() => onChange(value.map((x, k) => ({ ...x, m: k === i })))}
            />
            {t("Es la principal", "Main location")}
          </label>
        </div>
      ))}
      {value.length < 12 && (
        <button
          type="button"
          className="btn"
          onClick={() => onChange([...value, { n: "", c: null, m: false }])}
        >
          <Plus className="ic" />
          {t("Agregar sucursal", "Add location")}
        </button>
      )}
    </div>
  );
}
