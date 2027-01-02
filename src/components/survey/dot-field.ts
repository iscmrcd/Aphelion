/**
 * Malla de puntos de fondo: la misma idea del banner del inicio, en canvas.
 *
 * - glow(0..1): qué tan encendida está. Sube conforme se avanza en la encuesta.
 * - orbit(true): dibuja la órbita de la marca. El afelio es su punto más lejano del sol:
 *   siempre queda dentro de la pantalla, lleva un anillo y suelta una onda cuando llega el planeta.
 * - ping(x, y): onda que sale de donde se tocó la pantalla.
 *
 * Con "reducir movimiento" activo se pinta quieta. Se pausa en segundo plano.
 */
const GAP = 14;
const LEVELS = 16;
const FRAME_MS = 32;
const RIPPLE_MS = 1500;
const TAU = Math.PI * 2;

/** Qué tan ovalada es la órbita: alto entre largo. 1 sería un círculo. */
const SQUASH = 0.44;
const ECC = Math.sqrt(1 - SQUASH * SQUASH);
/** Segundos por vuelta y cuánto dura la estela. */
const LAP = 18;
const TRAIL = 1.5;
const PULSE = 3.2;
/** Separación de los puntos que marcan la línea. */
const BEAD = 9;
/** Radio del anillo del afelio. */
const RING = 22;
/** El planeta es un racimo de puntos que se mueve completo: centro, 6 y 12 alrededor. */
const PLANET = [0, 1, 2].flatMap((ring) =>
  Array.from({ length: ring ? ring * 6 : 1 }, (_, i) => ({
    far: ring * (ring === 2 && i % 2 ? 0.87 : 1),
    turn: (i / (ring * 6 || 1)) * TAU,
  })),
);

export type DotField = {
  glow: (level: number) => void;
  orbit: (on: boolean) => void;
  ping: (x: number, y: number) => void;
  destroy: () => void;
};

type Dot = {
  x: number;
  y: number;
  /** Punto intermedio: solo existe cerca del dibujo, para que se vea con más detalle. */
  fine: boolean;
  /** Cuánto lo jala el sol. */
  pullX: number;
  pullY: number;
  /** Posición en los ejes de la órbita, ya jalado. */
  u: number;
  v: number;
  /** Distancia a la línea de la órbita y momento de la vuelta en que pasa el planeta. */
  line: number;
  when: number;
  toSun: number;
  sunAngle: number;
};

/** Punto fijo sobre la línea de la órbita: da un óvalo limpio, sin escalones. */
/* near: 1 es el lado cercano, 0 el lejano. */
type Bead = { x: number; y: number; when: number; near: number; toFar: number };

/** Brillo que deja el planeta: 1 donde está y se apaga con los segundos. */
function trail(mean: number, when: number) {
  const age = ((((mean - when) % TAU) + TAU) % TAU) * (LAP / TAU);
  return Math.exp(-age / TRAIL);
}

/** Largo, inclinación y centro para que la órbita completa quepa arriba del título. */
function layout(width: number, height: number) {
  const wide = width >= 900;
  const phone = width < 600;
  const tilt = wide ? -0.27 : phone ? -0.72 : -0.45;
  const left = width * (wide ? 0.37 : 0.06);
  const right = Math.min(width * 0.965, width - RING - 14);
  const top = Math.max(84, height * 0.1);
  const bottom = height * (wide ? 0.57 : 0.52);
  const halfWidth = Math.hypot(Math.cos(tilt), SQUASH * Math.sin(tilt));
  const halfHeight = Math.hypot(Math.sin(tilt), SQUASH * Math.cos(tilt));
  const a = Math.max(
    90,
    Math.min((right - left) / 2 / halfWidth, (bottom - top) / 2 / halfHeight, 560),
  );
  return {
    a,
    b: a * SQUASH,
    cx: right - a * halfWidth,
    cy: (top + bottom) / 2,
    cos: Math.cos(tilt),
    sin: Math.sin(tilt),
    sun: Math.min(34, Math.max(17, a * 0.062)),
  };
}

export function createDotField(canvas: HTMLCanvasElement): DotField | null {
  const g = canvas.getContext("2d");
  if (!g) return null;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let orbit = 0;
  let orbitTarget = 0;
  let glow = 0.16;
  let glowTarget = 0.16;
  let ripples: { x: number; y: number; t: number }[] = [];
  let last = 0;
  let frame = 0;
  let lapStart = 0;
  let dots: Dot[] = [];
  let beads: Bead[] = [];
  let path = layout(1, 1);
  const buckets: number[][] = Array.from({ length: LEVELS + 1 }, () => []);

  /** Todo lo que no cambia entre cuadros se calcula una vez por tamaño de pantalla. */
  function build() {
    path = layout(width, height);
    const { a, b, cx, cy, cos, sin, sun } = path;
    const sunX = cx - a * ECC * cos;
    const sunY = cy - a * ECC * sin;
    const half = GAP / 2;
    dots = [];
    for (let row = 1; row * half < height + GAP; row++)
      for (let col = 1; col * half < width + GAP; col++) {
        const fine = row % 2 === 0 || col % 2 === 0;
        const x = col * half;
        const y = row * half;
        const fromSun = Math.hypot(x - sunX, y - sunY) || 1;
        // La malla se hunde hacia el sol, como el espacio con la gravedad.
        const pull = -Math.min(fromSun * 0.13, (sun * 46) / (fromSun + sun * 5));
        const pullX = ((x - sunX) / fromSun) * pull;
        const pullY = ((y - sunY) / fromSun) * pull;
        const dx = x + pullX - cx;
        const dy = y + pullY - cy;
        const u = dx * cos + dy * sin;
        const v = -dx * sin + dy * cos;
        const k = Math.hypot(u / a, v / b) || 1e-6;
        const line = ((k - 1) * k) / Math.hypot(u / (a * a), v / (b * b));
        const toSun = Math.hypot(u + a * ECC, v);
        if (fine && Math.abs(line) > 22 && toSun > sun * 3.4) continue;
        const e = Math.atan2(-v / b, -u / a);
        dots.push({
          x,
          y,
          fine,
          pullX,
          pullY,
          u,
          v,
          line,
          when: e - ECC * Math.sin(e),
          toSun,
          sunAngle: Math.atan2(v, u + a * ECC),
        });
      }

    beads = [];
    let walked = BEAD;
    const steps = 2400;
    for (let i = 0; i < steps; i++) {
      const e = (i / steps) * TAU;
      walked += (TAU / steps) * Math.hypot(a * Math.sin(e), b * Math.cos(e));
      if (walked < BEAD) continue;
      walked -= BEAD;
      const u = -a * Math.cos(e);
      const v = -b * Math.sin(e);
      beads.push({
        x: cx + u * cos - v * sin,
        y: cy + u * sin + v * cos,
        when: e - ECC * Math.sin(e),
        near: 0.5 + 0.5 * (v / b),
        toFar: Math.hypot(u - a, v),
      });
    }
  }

  const put = (x: number, y: number, light: number) => {
    buckets[Math.max(0, Math.min(LEVELS, Math.round(light * LEVELS)))].push(x, y);
  };

  function paint(now: number) {
    const t = now / 1000;
    const { a, b, cx, cy, cos, sin, sun } = path;
    // Kepler: el planeta pasa rápido junto al sol y casi se detiene en el afelio.
    const mean = still.matches
      ? Math.PI * 0.8
      : ((((now - lapStart) / 1000 / LAP) * TAU - 0.25) % TAU) + (now < lapStart ? TAU : 0);
    let e = mean;
    for (let i = 0; i < 12; i++) e -= (e - ECC * Math.sin(e) - mean) / (1 - ECC * Math.cos(e));
    const pu = -a * Math.cos(e);
    const pv = -b * Math.sin(e);
    const arrived = ((mean - Math.PI) / TAU) * LAP;
    const pulse = !still.matches && arrived > 0 && arrived < PULSE ? arrived / PULSE : 0;
    ripples = ripples.filter((r) => now - r.t < RIPPLE_MS);
    for (const bucket of buckets) bucket.length = 0;

    for (const p of dots) {
      if (p.fine && orbit < 0.02) continue;
      let x = p.x;
      let y = p.y;
      let light = 0;
      if (!p.fine) {
        const w =
          0.5 + 0.5 * Math.sin(x * 0.0062 + t * 0.45 + 1.8 * Math.sin(y * 0.0055 - t * 0.28));
        const w2 = 0.5 + 0.5 * Math.sin(y * 0.008 - x * 0.003 + t * 0.33);
        light = 0.07 + glow * w * w * (0.35 + w2) * (1 - orbit * 0.6);
      }
      if (orbit > 0.01) {
        let art = 0;
        if (p.line > -30 && p.line < 30) {
          const fade = trail(mean, p.when);
          const thick = 4 + 7 * fade;
          art += 0.8 * fade * Math.exp((-p.line * p.line) / (thick * thick));
        }
        const s = p.toSun / sun;
        if (s < 9) {
          const flare = 1 + 0.16 * Math.sin(p.sunAngle * 5 + t * 0.7) * Math.min(1, s / 2);
          art += 0.85 * Math.exp(-(s ** 2) * 0.62) + 0.44 * flare * Math.exp(-s * 0.5);
        }
        const du = p.u - pu;
        const dv = p.v - pv;
        const toPlanet = Math.hypot(du, dv);
        if (toPlanet < 130) {
          art += 0.3 * Math.exp(-toPlanet / 16);
          // El planeta también jala la malla, pero menos.
          const pull = (-orbit * Math.min(toPlanet * 0.25, 90 / (toPlanet + 18))) / (toPlanet || 1);
          x += (du * cos - dv * sin) * pull;
          y += (du * sin + dv * cos) * pull;
        }
        // Los puntos intermedios entran poco a poco para que no se note dónde empiezan.
        light += orbit * (p.fine ? Math.max(0, art - 0.16) * 1.1 : art);
        x += orbit * p.pullX;
        y += orbit * p.pullY;
      }
      if (!p.fine)
        for (const r of ripples) {
          const age = (now - r.t) / RIPPLE_MS;
          const q = Math.hypot(x - r.x, y - r.y) - age * Math.max(width, height) * 0.75;
          if (q > -90 && q < 30) light += Math.exp((-q * q) / 900) * (1 - age) * 0.75;
        }
      put(x, y, light);
    }
    if (orbit > 0.01) {
      const spin = t * 0.12;
      for (const p of beads) {
        const base = p.toFar < RING + 3 ? 0 : 0.2 + 0.24 * p.near;
        put(p.x, p.y, orbit * (base + 0.6 * trail(mean, p.when)));
      }
      const circle = (radius: number, count: number, light: number) => {
        for (let i = 0; i < count; i++) {
          const turn = (i / count) * TAU + spin;
          put(
            cx + a * cos + radius * Math.cos(turn),
            cy + a * sin + radius * Math.sin(turn),
            orbit * light,
          );
        }
      };
      circle(RING, 16, 0.32 + (pulse ? 0.45 * (1 - pulse) : 0));
      if (pulse) {
        circle(RING + 26 * Math.sqrt(pulse), 24, 0.55 * (1 - pulse));
        circle(RING + 62 * Math.sqrt(pulse), 32, 0.38 * (1 - pulse) ** 1.5);
      }
      // Más grande del lado cercano, más chico del lejano.
      const space = Math.min(1, 0.62 + a / 900) * (4.9 + 0.9 * (pv / b));
      for (const p of PLANET) {
        const u = pu + space * p.far * Math.cos(p.turn + spin * 2);
        const v = pv + space * p.far * Math.sin(p.turn + spin * 2);
        put(cx + u * cos - v * sin, cy + u * sin + v * cos, orbit * (1 - 0.2 * p.far));
      }
    }

    g!.clearRect(0, 0, width, height);
    g!.fillStyle = "#e8ebf3";
    for (let level = 1; level <= LEVELS; level++) {
      const points = buckets[level];
      if (!points.length) continue;
      const alpha = level / LEVELS;
      const r = 0.65 + alpha * 2.1;
      g!.globalAlpha = alpha;
      g!.beginPath();
      for (let i = 0; i < points.length; i += 2) {
        if (r < 1.3) g!.rect(points[i] - r, points[i + 1] - r, r * 2, r * 2);
        else {
          g!.moveTo(points[i] + r, points[i + 1]);
          g!.arc(points[i], points[i + 1], r, 0, TAU);
        }
      }
      g!.fill();
    }
  }

  const settle = () => {
    if (!still.matches) return;
    orbit = orbitTarget;
    glow = glowTarget;
    paint(0);
  };
  const resize = () => {
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    build();
    paint(performance.now());
  };
  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    if (document.hidden || still.matches || now - last < FRAME_MS) return;
    last = now;
    orbit += (orbitTarget - orbit) * 0.07;
    glow += (glowTarget - glow) * 0.05;
    paint(now);
  };
  window.addEventListener("resize", resize);
  resize();
  frame = requestAnimationFrame(loop);

  return {
    glow: (level) => {
      glowTarget = 0.14 + 0.2 * level;
      settle();
    },
    orbit: (on) => {
      // Cada vez que aparece, el planeta sale disparado desde el sol hacia el afelio.
      if (on && !orbitTarget) lapStart = performance.now();
      orbitTarget = on ? 1 : 0;
      settle();
    },
    ping: (x, y) => {
      if (!still.matches) ripples.push({ x, y, t: performance.now() });
    },
    destroy: () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    },
  };
}
