/**
 * Malla de puntos de fondo: la misma idea del banner del inicio, en canvas.
 *
 * - glow(0..1): qué tan encendida está. Sube conforme se avanza en la encuesta.
 * - orbit(true): dibuja una órbita con su planeta (el afelio es su punto más lejano).
 * - ping(x, y): onda que sale de donde se tocó la pantalla.
 *
 * Con "reducir movimiento" activo se pinta quieta. Se pausa en segundo plano.
 */
const GAP = 14;
const LEVELS = 16;
const FRAME_MS = 32;
const RIPPLE_MS = 1500;
const TAU = Math.PI * 2;

export type DotField = {
  glow: (level: number) => void;
  orbit: (on: boolean) => void;
  ping: (x: number, y: number) => void;
  destroy: () => void;
};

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

  function paint(now: number) {
    const t = now / 1000;
    const buckets: number[][] = Array.from({ length: LEVELS + 1 }, () => []);
    const wide = width >= 900;
    const rx = wide ? Math.min(width * 0.27, 420) : Math.min(width * 0.44, 300);
    const ry = rx * 0.7;
    const cx = width * (wide ? 0.8 : 0.52);
    const cy = wide ? height * 0.31 : Math.min(height * 0.25, 210);
    const cos = Math.cos(-0.3);
    const sin = Math.sin(-0.3);
    const ecc = Math.sqrt(1 - 0.49);
    // Kepler: el planeta va más lento cerca del afelio.
    const mean = still.matches ? Math.PI * 0.9 : ((t * TAU) / 16) % TAU;
    let angle = mean;
    for (let i = 0; i < 6; i++) angle = mean + ecc * Math.sin(angle);
    const px = -rx * Math.cos(angle);
    const py = -ry * Math.sin(angle);
    const sun = -rx * ecc;
    ripples = ripples.filter((r) => now - r.t < RIPPLE_MS);

    for (let y = GAP / 2; y < height; y += GAP)
      for (let x = GAP / 2; x < width; x += GAP) {
        const w =
          0.5 + 0.5 * Math.sin(x * 0.0062 + t * 0.45 + 1.8 * Math.sin(y * 0.0055 - t * 0.28));
        const w2 = 0.5 + 0.5 * Math.sin(y * 0.008 - x * 0.003 + t * 0.33);
        let light = 0.07 + glow * w * w * (0.35 + w2) * (1 - orbit * 0.55);
        if (orbit > 0.01) {
          const dx = x - cx;
          const dy = y - cy;
          const u = dx * cos + dy * sin;
          const v = -dx * sin + dy * cos;
          const d = (Math.hypot(u / rx, v / ry) - 1) * ry;
          if (d > -40 && d < 40) {
            let behind = (Math.atan2(-v / ry, -u / rx) - angle) % TAU;
            if (behind > 0) behind -= TAU;
            light += orbit * Math.exp((-d * d) / 90) * (0.16 + 0.7 * Math.exp(behind * 0.9));
          }
          const toSun = (u - sun) ** 2 + v * v;
          const toPlanet = (u - px) ** 2 + (v - py) ** 2;
          light +=
            orbit *
            (Math.exp(-toSun / 1500) * 1.1 +
              Math.exp(-toSun / 9000) * 0.25 +
              Math.exp(-toPlanet / 420) * 1.2);
        }
        for (const r of ripples) {
          const age = (now - r.t) / RIPPLE_MS;
          const q = Math.hypot(x - r.x, y - r.y) - age * Math.max(width, height) * 0.75;
          if (q > -90 && q < 30) light += Math.exp((-q * q) / 900) * (1 - age) * 0.75;
        }
        buckets[Math.min(LEVELS, Math.round(light * LEVELS))].push(x, y);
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
