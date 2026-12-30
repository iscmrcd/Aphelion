"""Cover art for the blog posts: hero, 2x hero, listing card and share image.

One palette per category and five line patterns that rotate, so neighbours in
the listing never repeat a pattern. A few posts whose subject owns a colour
(WhatsApp, coffee, wine) use a palette of their own. Output is deterministic:
the slug is the seed.

Setup: pip install numpy scipy pillow playwright, plus the Inter font installed.
Usage: python3 scripts/blog-covers/generate.py [slug ...]   (default: covers.json)
Then set `cover: true` on the post in src/lib/blog-data.ts.

Files in public/images/blog/, all 1.905:1:
  <slug>.webp      1440x756   article header, no grain (the page lays grain.png)
  <slug>-2x.webp   2880x1512  same, retina
  <slug>-card.webp  800x420   listing card, grain baked in
  <slug>-og.jpg    1200x630   share preview, grain and short Spanish title

English share previews (<slug>-og-en.jpg) reuse the retina hero of any cover,
old or new, and take titles from src/lib/blog-seo-en.ts through Bun:
  python3 scripts/blog-covers/generate.py --english [slug ...]
"""

import html
import json
import subprocess
import sys
import zlib
from io import BytesIO
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, zoom

HERE = Path(__file__).parent
OUT = HERE.parent.parent / "public/images/blog"
W, H = 2880, 1512  # master size; everything else is scaled from it
FW, FH = 720, 378  # the gradient is smooth, so it is computed small

# Dark to light/hot, sampled from the first 118 covers.
PALETTES = {
    "SEO": ["#1c2a78", "#2f58b4", "#5a6fb4", "#a98a9c", "#e0884a", "#c4491d"],
    "Diseño Web": ["#3a1f7d", "#6e49a5", "#9560b0", "#c8688c", "#e39152", "#f0bb6e"],
    "Publicidad": ["#0c0c0c", "#1c1c1c", "#333333", "#555555", "#868686", "#c2c2c2"],
    "Video y Drone": ["#141414", "#303030", "#525252", "#777777", "#9c9c9c", "#cfcfcf"],
    "Marketing Inmobiliario": ["#14280f", "#2c4a1f", "#4f6d33", "#769257", "#a2b793", "#cbd9e2"],
    "Estrategia de Marketing": ["#174652", "#2b646f", "#407a83", "#b0a383", "#e39b57", "#c95420"],
    "Marketing Médico": ["#122a62", "#1b4e96", "#2170b8", "#2a9ed3", "#7cc9e8", "#f0a2ae"],
    "Automatización": ["#262a7e", "#3d42a8", "#5b60c8", "#8689df", "#d49cdc", "#a0d8f0"],
    "IA y Tecnología": ["#140e36", "#2c1f6c", "#4f37b6", "#574cd3", "#47b7f4", "#b4eafc"],
    # Subjects with a colour of their own.
    "whatsapp": ["#07291a", "#12543a", "#238058", "#4fb081", "#8ad4ac", "#d8f3e5"],
    "vino": ["#24060f", "#4d0f22", "#7a1d38", "#a8475c", "#d58c8a", "#f1cfb8"],
    "solar": ["#1d1420", "#4a2a2c", "#8a4a26", "#cf7e2c", "#f0ae45", "#fbe09a"],
}
LABELS = {
    "Diseño Web": "Diseño web",
    "Video y Drone": "Video y dron",
    "Marketing Inmobiliario": "Inmobiliario",
    "Estrategia de Marketing": "Estrategia",
    "Marketing Médico": "Marketing médico",
}


def noise(rng, scale, stretch=1.0):
    """Smooth noise in [-1, 1]; `stretch` elongates it into streaks."""
    pad = 60
    n = rng.standard_normal((FH + 2 * pad, FW + 2 * pad))
    n = gaussian_filter(n, (scale * stretch, scale), mode="wrap")[pad:-pad, pad:-pad]
    return n / np.abs(n).max()


def sample(field, x, y):
    """Bilinear lookup with clamped coordinates."""
    x, y = np.clip(x, 0, FW - 1.001), np.clip(y, 0, FH - 1.001)
    x0, y0 = x.astype(int), y.astype(int)
    fx, fy = x - x0, y - y0
    return (
        field[y0, x0] * (1 - fx) * (1 - fy)
        + field[y0, x0 + 1] * fx * (1 - fy)
        + field[y0 + 1, x0] * (1 - fx) * fy
        + field[y0 + 1, x0 + 1] * fx * fy
    )


def gradient(palette, hot, seed):
    rng = np.random.default_rng(seed)
    y, x = np.mgrid[0:FH, 0:FW].astype(float)
    # Folding the coordinates twice gives the silky creases of the originals.
    wx = x + 120 * noise(rng, 55) + 46 * noise(rng, 24, 1.8)
    wy = y + 95 * noise(rng, 60) + 40 * noise(rng, 26)
    cx, cy = hot[0] * FW, hot[1] * FH
    glow = -np.hypot((wx - cx) / FW, (wy - cy) / FW * 1.25)
    folds = sample(noise(rng, 34, 2.2), wx, wy)
    t = glow + 0.17 * folds
    # Even out the tones so every cover shows the whole palette.
    rank = np.empty(t.size)
    rank[np.argsort(t.ravel())] = np.linspace(0, 1, t.size)
    linear = (t - t.min()) / (t.max() - t.min())
    t = gaussian_filter(0.75 * rank.reshape(t.shape) ** 1.7 + 0.25 * linear**1.3, 2.2)
    stops = np.array([[int(c[i : i + 2], 16) for i in (1, 3, 5)] for c in palette], float)
    pos = np.linspace(0, 1, len(stops))
    small = np.stack([np.interp(t, pos, stops[:, i]) for i in range(3)], -1)
    small = gaussian_filter(small, (1.5, 1.5, 0))
    big = zoom(small, (H / FH, W / FW, 1), order=1)
    return gaussian_filter(big, (3, 3, 0))


def stroke(field, period, width):
    """Anti-aliased iso-lines of a field, constant width whatever its slope."""
    gy, gx = np.gradient(field)
    slope = np.maximum(np.hypot(gx, gy), 1e-6)
    distance = np.abs((field / period) - np.round(field / period)) * period / slope
    return np.clip(width / 2 + 0.5 - distance, 0, 1)


def drawn(paths, width):
    """Rasterises polylines given in master pixels, 2x supersampled."""
    image = Image.new("L", (W * 2, H * 2))
    d = ImageDraw.Draw(image)
    for path in paths:
        d.line([(px * 2, py * 2) for px, py in path], fill=255, width=round(width * 2), joint="curve")
    return np.asarray(image.resize((W, H), Image.LANCZOS), float) / 255


def arc(cx, cy, r, a0, a1):
    return [(cx + r * np.cos(a), cy + r * np.sin(a)) for a in np.radians(np.linspace(a0, a1, 48))]


def lines(pattern, hot, seed, width):
    rng = np.random.default_rng(seed + 1)
    y, x = np.mgrid[0:H, 0:W].astype(np.float64)
    if pattern == "circulos":
        r = np.hypot(x - hot[0] * W, y - hot[1] * H)
        return 0.42 * stroke(r, 92, width) * (r > 46)
    if pattern == "ondas":
        phase = rng.uniform(0, 6.28, 4)
        drift = 16 * np.sin(x / 105 + phase[0] + y / 420) + 11 * np.sin(x / 190 + phase[1] - y / 260)
        return 0.30 * stroke(y + drift, 54, width)
    if pattern == "relieve":
        # Contour lines around the centre, with the faint cross-hair.
        dx, dy = (x - W / 2) * 0.86, y - H / 2
        radius = (np.abs(dx) ** 3 + np.abs(dy) ** 3) ** (1 / 3)
        ripple = 26 * np.sin(y / 48 + dx / 300) + 22 * np.sin(x / 52 - dy / 260)
        field = radius + ripple * np.clip(radius / 300, 0, 1)
        mask = np.clip((radius - 330) / 40, 0, 1)
        cross = (np.abs(x - W / 2) < width / 2) | (np.abs(y - H / 2) < width / 2)
        return np.maximum(0.24 * stroke(field, 78, width) * mask, 0.20 * cross)
    if pattern == "escalones":
        r, v1, v2, step1, step2, gap = 195, 413, 1080, 594, 648, 900
        paths = []
        for i in range(-1, 3):
            a = 774 + i * gap
            b, c = a + step1, a + step1 + step2
            paths.append(
                [(a, -10)] + arc(a + r, v1 - r, r, 180, 90) + arc(b - r, v1 + r, r, -90, 0)
                + arc(b + r, v2 - r, r, 180, 90) + arc(c - r, v2 + r, r, -90, 0) + [(c, H + 10)]
            )
        return 0.62 * drawn(paths[1:], width * 1.25)
    if pattern == "marco":
        # Outline of a wide and a tall rounded rectangle crossing, plus the inner frame.
        def box(x0, y0, x1, y1, r):
            qx = np.abs(x - (x0 + x1) / 2) - (x1 - x0) / 2 + r
            qy = np.abs(y - (y0 + y1) / 2) - (y1 - y0) / 2 + r
            return np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r

        outer = np.minimum(box(0, 240, W, 1270, 135), box(750, 0, 2130, H, 120))
        inner = box(950, 410, 1930, 1104, 115)
        ring = lambda d: np.clip(width / 2 + 0.5 - np.abs(d), 0, 1)
        return np.maximum(0.50 * ring(outer), 0.42 * ring(inner))
    raise ValueError(pattern)


def with_grain(image, seed, strength):
    rng = np.random.default_rng(seed + 2)
    a = np.asarray(image, float)
    n = gaussian_filter(rng.standard_normal(a.shape[:2]), 0.45)
    a = a + (n / n.std() * strength)[..., None]
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


def text_page(title, label, background):
    import base64

    data = base64.b64encode(background).decode()
    return f"""<style>*{{margin:0}}body{{width:1200px;height:630px;position:relative;color:#fff;
font-family:Inter;background:url(data:image/png;base64,{data});background-size:1200px 630px}}
div{{position:absolute;left:83px}}</style>
<div style="top:73px;font-size:26px;font-weight:500;line-height:32px;letter-spacing:-.02em">Aphelion</div>
<div style="top:0;height:630px;width:760px;display:flex;align-items:center"><p style="font-size:60px;
line-height:70px;letter-spacing:-.045em;text-wrap:balance;text-shadow:0 1px 28px rgba(0,0,0,.28)">{html.escape(title)}</p></div>
<div style="top:535px;font-size:22px;line-height:28px;letter-spacing:-.02em">Blog · {html.escape(label)}</div>"""


def english(slugs):
    """Share previews with the English title, for every post that has a cover."""
    code = (
        'import {BLOG_POSTS as P, postSeoEn as s} from "./src/lib/blog-data.ts";'
        "console.log(JSON.stringify(P.filter(p=>p.cover).map(p=>[p.slug,"
        's(p).title.replace(" | Aphelion",""),p.category])))'
    )
    posts = json.loads(subprocess.check_output(["bun", "-e", code], cwd=HERE.parent.parent))
    from playwright.sync_api import sync_playwright

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1200, "height": 630})
        for slug, title, category in posts:
            if slugs and slug not in slugs:
                continue
            hero = Image.open(OUT / f"{slug}-2x.webp").convert("RGB").resize((1200, 630), Image.LANCZOS)
            buffer = BytesIO()
            with_grain(hero, zlib.crc32(slug.encode()), 7).save(buffer, "PNG")
            page.set_content(text_page(title, category, buffer.getvalue()))
            page.evaluate("document.fonts.ready")
            page.screenshot(path=str(OUT / f"{slug}-og-en.jpg"), type="jpeg", quality=78)
        browser.close()


def main():
    if "--english" in sys.argv:
        return english(sys.argv[sys.argv.index("--english") + 1 :])
    covers = json.loads((HERE / "covers.json").read_text(encoding="utf8"))
    wanted = sys.argv[1:] or list(covers)
    from playwright.sync_api import sync_playwright

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1200, "height": 630})
        for slug in wanted:
            c = covers[slug]
            # "salt" redraws a cover whose light area fell under the title.
            seed = zlib.crc32(f"{slug}{c.get('salt', '')}".encode())
            base = gradient(PALETTES[c.get("palette", c["category"])], c["hot"], seed)

            def compose(width):
                alpha = lines(c["pattern"], c["hot"], seed, width)[..., None]
                return Image.fromarray((base + (255 - base) * alpha).clip(0, 255).astype(np.uint8))

            master = compose(3.0)
            master.save(OUT / f"{slug}-2x.webp", quality=72, method=6)
            master.resize((1440, 756), Image.LANCZOS).save(OUT / f"{slug}.webp", quality=72, method=6)
            bold = compose(4.2)  # small sizes need a slightly heavier line
            with_grain(bold.resize((800, 420), Image.LANCZOS), seed, 9).save(
                OUT / f"{slug}-card.webp", quality=82, method=6)
            buffer = BytesIO()
            with_grain(bold.resize((1200, 630), Image.LANCZOS), seed, 11).save(buffer, "PNG")
            page.set_content(text_page(c["title"], LABELS.get(c["category"], c["category"]), buffer.getvalue()))
            page.evaluate("document.fonts.ready")
            page.screenshot(path=str(OUT / f"{slug}-og.jpg"), type="jpeg", quality=86)
            print(slug, c["pattern"])
        browser.close()


if __name__ == "__main__":
    main()
