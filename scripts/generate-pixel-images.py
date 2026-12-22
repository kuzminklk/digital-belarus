#!/usr/bin/env python3
"""Generate the pixel-art image set for public/pixel/.

- Observatory plates (`hero-lunar*`, `atlas*`): 1-bit Floyd–Steinberg dithered
  engravings in warm ink (#12100d) and archival cream (#ebe2d1).
- Founder portrait (`portrait*`): 1-bit ink/cream engraving spiced with solar
  yellow (#f0c419) and burnished ochre (#8a6008) pulled from the founder's
  yellow jacket in the source photograph.
- Portfolio case covers (`case-*`): 16-colour retro pixel art (240x180 grid
  upscaled 5x with nearest-neighbour and ordered Bayer 4x4 dithering).

Sources: assets are cached in .cache/pixel-src/ and downloaded from the URLs in
SOURCES when absent. Licences and authors are recorded in
docs/design/image-credits.md — keep that file in sync when adding an asset.

Run: python3 scripts/generate-pixel-images.py
"""

from __future__ import annotations

import argparse
import colorsys
import os
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "pixel"
CACHE = ROOT / ".cache" / "pixel-src"
FONT_CACHE = ROOT / ".cache" / "og-fonts"

# Core studio palette constants.
INK = (18, 16, 13)  # #12100d
INK_RAISED = (28, 24, 19)  # #1c1813
INK_PANEL = (42, 36, 29)  # #2a241d
INK_LINE = (61, 53, 41)  # #3d3529
CREAM = (235, 226, 209)  # #ebe2d1
CREAM_DIM = (185, 172, 149)  # #b9ac95
SOLAR = (240, 196, 25)  # #f0c419
OCHRE = (138, 96, 8)  # #8a6008
ONLINE_GREEN = (82, 183, 136)  # #52b788
CHECK_BLUE = (93, 169, 233)  # #5da9e9

BAYER_4X4 = (
    (0, 8, 2, 10),
    (12, 4, 14, 6),
    (3, 11, 1, 9),
    (15, 7, 13, 5),
)

WORLD = Path("/home/kuzminklk/computer-science/artificial-intelligence/web")

SOURCES = {
    # NASA Apollo 17 lunar surface panorama (public domain).
    # Source collection: https://www.lpi.usra.edu/resources/apollo/
    # A high-resolution NASA Apollo 17 Station 1 panorama is expected locally
    # (the crops below are tuned for the 21067 x 3575 file supplied for the
    # build). If it is absent, the public-domain Commons reference is fetched
    # instead, but crops then need retuning.
    "moon": {
        "path": "/tmp/noctra-src/moon-pano.jpg",
        "url": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Apollo_17_Station_1_Panorama.jpg",
    },
    # Andreas Cellarius, Harmonia Macrocosmica (1660), public domain.
    "atlas": {
        "path": "/tmp/noctra-src/star-atlas.jpg",
        "url": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Cellarius_Harmonia_Macrocosmica_-_Haemisphaerium_Stellatum_Australe_Antiquum.jpg",
    },
    # Studio founder portrait, own photograph.
    "portrait": {
        "path": str(ROOT / "public" / "images" / "daniel-kuzmin.jpg"),
        "url": None,
    },
    # Yasna case: forest photo story, own photograph.
    "yasna": {
        "path": str(WORLD / "fairy-tail" / "assets" / "photos" / "03-canopy-1800.jpg"),
        "url": None,
    },
    # Central Park case: CC0 café interior by Kavig624 (Wikimedia Commons).
    "cafe": {
        "path": "/tmp/noctra-src/Cafe_Interior_with_Coffee.jpg",
        "url": "https://upload.wikimedia.org/wikipedia/commons/3/38/Cafe_Interior_with_Coffee.jpg",
    },
    # Spadchyna case: CC BY-SA 4.0 ceramic wisents by Tatiana Markina.
    "pottery": {
        "path": "/tmp/noctra-src/2024.11.03_Ceramic_Wisents_from_Ivianiec_Valo%C5%BEyn_District_Minsk_Region_1970s_Museum_Belarusian_Folk_Art.jpg",
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/65/2024.11.03_Ceramic_Wisents_from_Ivianiec_Valo%C5%BEyn_District_Minsk_Region_1970s_Museum_Belarusian_Folk_Art.jpg",
    },
    # Rubens travel agency case: Peter Paul Rubens, Landscape with a Rainbow (PD).
    "rubens": {
        "path": str(WORLD / "rubens" / "public" / "art" / "hero-1600.jpg"),
        "url": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Rubens_Peter_Paul_-_Landscape_with_a_Rainbow.jpg",
    },
    # Accounting Consultation Volkovysk case: Signal Ledger signboard graphic.
    "accounting-volkovysk": {
        "path": str(WORLD / "legal-consultation" / "public" / "og" / "og-ru.png"),
        "url": None,
    },
    # Tourist Volkovysk case: Swedish Hill in Volkovysk (CC BY-SA 3.0 by Валацуга).
    "tourist-volkovysk": {
        "path": str(WORLD / "tourist-volkovysk" / "public" / "images" / "places" / "swedish-hill-1200.jpg"),
        "url": None,
    },
    # Happy People café case: lunch combo photograph from @s4l_cafe_volkovysk.
    "happy-people": {
        "path": str(WORLD / "happy-people" / "public" / "images" / "lunch-combo.jpg"),
        "url": None,
    },
    # Day Night salon case: sunlit interior with blinds.
    "day-night": {
        "path": str(WORLD / "day-night" / "public" / "images" / "home" / "hero-day.jpg"),
        "url": None,
    },
    # Reforma salon case: warm editorial portrait.
    "reforma": {
        "path": str(WORLD / "reforma" / "public" / "images" / "v2" / "studio" / "hero-portrait.jpg"),
        "url": None,
    },
    # Tavkor Plus demo: general contractor documentary photography. The
    # sibling's primary hero (hero.webp, AZS № 11 Brest) is 2000x900, so every
    # 4:3 crop keeps roughly half the frame as flat pavement under overcast
    # light; hero-b.webp (AZS № 79, Vishnevka, 2024) is the same 2:1 shape but
    # gives the cover a sunlit, high-contrast finished station.
    "tavkor": {
        "path": str(WORLD / "tavkor" / "public" / "images" / "editorial" / "hero-b.webp"),
        "url": None,
    },
    # Mell demo: venue photography from @cafe_mell_loungebar. Racked billiard
    # balls on green cloth (play-billiard.webp, 1200x1488) crop cleanly to 4:3
    # and read as pixel art far better than the dark 2:1 hall panorama.
    "mell": {
        "path": str(WORLD / "mell" / "public" / "images" / "play-billiard.webp"),
        "url": None,
    },
    # Brows / Ох Брови demo: studio photography from @oh_bro.vi. Editorial brow
    # and eye close-up (hero-brow.jpg, 1184x1568) crops cleanly to 4:3.
    "brows": {
        "path": str(WORLD / "brows" / "public" / "images" / "hero" / "hero-brow.jpg"),
        "url": None,
    },
}

# Pixel-art Telegram chat for the PraBot case, drawn from scratch (no photo).
HANJET_CANDIDATES = [
    FONT_CACHE / "handjet.ttf",
    Path("/tmp/pixelfonts/handjet.ttf"),
]
HANDJET_URL = (
    "https://raw.githubusercontent.com/google/fonts/main/ofl/handjet/Handjet%5BELGR%2CELSH%2Cwght%5D.ttf"
)

# The mark grid is duplicated from src/components/brand/PixelMark.tsx so the
# avatar can wear the same star without a Node toolchain.
MARK_STAR = [
    "................",
    ".......##.......",
    "..##...##...##..",
    "..###..##..###..",
    "...###.##.###...",
    "....########....",
    ".....######.....",
    ".##############.",
    ".##############.",
    ".....######.....",
    "....########....",
    "...###.##.###...",
    "..###..##..###..",
    "..##...##...##..",
    ".......##.......",
    "................",
]


def ensure_source(key: str) -> Path:
    """Return a local path for a source, downloading it into .cache if needed."""
    source = SOURCES[key]
    local = Path(source["path"]) if source["path"] else None
    if local and local.exists():
        return local
    cached = CACHE / f"{key}.jpg"
    if cached.exists():
        return cached
    if not source["url"]:
        raise SystemExit(
            f"missing local source for '{key}': {source['path']} (no download URL recorded)"
        )
    CACHE.mkdir(parents=True, exist_ok=True)
    print(f"downloading {key} -> {cached}")
    request = urllib.request.Request(
        source["url"], headers={"User-Agent": "digital-belarus-build/1.0 (design asset pipeline)"}
    )
    with urllib.request.urlopen(request, timeout=120) as response:  # noqa: S310
        cached.write_bytes(response.read())
    return cached


def dither(
    image: Image.Image,
    grid: tuple[int, int],
    *,
    target_dark: float,
    blur: float = 0.0,
    levels: tuple[int, int] | None = None,
) -> tuple[Image.Image, float]:
    """Grayscale, density-tune and Floyd–Steinberg dither to a 1-bit bitmap.

    ``levels`` is an optional (black, white) contrast stretch applied *before*
    downscaling. It is what keeps fine engraving linework readable at a low
    pixel grid: parchment is pushed to white and ink lines to black.
    """
    grey = ImageOps.grayscale(image)
    grey = ImageOps.autocontrast(grey, cutoff=1)
    if levels is not None:
        black, white = levels
        span = max(1, white - black)
        grey = grey.point(lambda value: max(0, min(255, round((value - black) / span * 255))))
    grey = grey.resize(grid, Image.LANCZOS)
    if blur:
        grey = grey.filter(ImageFilter.GaussianBlur(blur))

    target = max(0.02, min(0.98, target_dark))
    low, high = 0.2, 4.0
    best: tuple[float, Image.Image] | None = None
    for _ in range(16):
        gamma = (low + high) / 2
        lut = [min(255, max(0, round(255 * ((value / 255) ** gamma)))) for value in range(256)]
        bitmap = grey.point(lut).convert("1", dither=Image.Dither.FLOYDSTEINBERG)
        dark = bitmap.histogram()[0] / (grid[0] * grid[1])
        if best is None or abs(dark - target) < abs(best[0] - target):
            best = (dark, bitmap)
        if dark > target:
            high = gamma
        else:
            low = gamma
    assert best is not None
    dark, bitmap = best
    return bitmap, dark


def colourise(bitmap: Image.Image, *, invert: bool = False) -> Image.Image:
    """Map a 1-bit bitmap onto the ink/cream palette and bake the surface colour.

    Default mapping: black pixels are ink, white pixels are cream — bright
    areas become cream, dark areas become ink. ``invert`` swaps the two so the
    figures are cream on an ink field.
    """
    mask = bitmap.convert("L").point(lambda value: 0 if value < 128 else 1)
    if invert:
        mask = mask.point(lambda value: 1 - value)
    palette = Image.new("P", (1, 1))
    palette.putpalette(list(INK) + list(CREAM) + [0, 0, 0] * 254)
    output = Image.new("P", bitmap.size)
    output.putpalette(palette.getpalette())
    output.frombytes(mask.tobytes())
    return output


def save_asset(
    *,
    name: str,
    source_key: str,
    crop: tuple[int, int, int, int],
    grid: tuple[int, int],
    upscale: int,
    target_dark: float,
    blur: float = 0.0,
    invert: bool = False,
    levels: tuple[int, int] | None = None,
) -> None:
    source = Image.open(ensure_source(source_key)).convert("RGB")
    image = source.crop(crop)
    bitmap, dark = dither(image, grid, target_dark=target_dark, blur=blur, levels=levels)
    output = colourise(bitmap, invert=invert)
    output = output.resize((grid[0] * upscale, grid[1] * upscale), Image.NEAREST)
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / f"{name}.png"
    output.save(path, optimize=True, bits=1)
    size_kb = path.stat().st_size / 1024
    print(
        f"{name:22s} {grid[0] * upscale}x{grid[1] * upscale}  "
        f"grid {grid[0]}x{grid[1]} x{upscale}  ink {dark:.0%}  {size_kb:.0f} KB"
    )


def save_portrait_spiced(
    *,
    name: str,
    source_key: str,
    crop: tuple[int, int, int, int],
    grid: tuple[int, int],
    upscale: int,
    target_dark: float,
    blur: float = 0.4,
    invert: bool = False,
) -> None:
    """Render founder portrait as ink/cream engraving spiced with solar yellow.

    Preserves the 1-bit ink/cream Floyd-Steinberg engraving across the face,
    trees and sky, while detecting the founder's real yellow jacket via HSV
    and dithering it across a 4-tone ink -> ochre -> solar-yellow -> cream
    ramp using ordered 4x4 Bayer dithering.
    """
    source = Image.open(ensure_source(source_key)).convert("RGB").crop(crop)
    bitmap, dark = dither(source, grid, target_dark=target_dark, blur=blur)
    bw_pixels = bitmap.convert("L").load()
    rgb_small = source.resize(grid, Image.LANCZOS)
    rgb_pixels = rgb_small.load()

    width, height = grid
    indices = bytearray(width * height)
    yellow_count = 0

    for y in range(height):
        bayer_row = BAYER_4X4[y & 3]
        row_offset = y * width
        for x in range(width):
            r, g, b = rgb_pixels[x, y]
            h, s, v = colorsys.rgb_to_hsv(r / 255.0, g / 255.0, b / 255.0)
            # Match only the vivid golden-yellow windbreaker, excluding skin, hair & grass.
            if 0.085 <= h <= 0.145 and s >= 0.62 and v >= 0.42:
                yellow_count += 1
                threshold = (bayer_row[x & 3] + 0.5) / 16.0
                # Map brightness onto 4-tone ramp: 0=INK, 2=OCHRE, 3=SOLAR, 1=CREAM
                tone = max(0.0, min(1.0, (v - 0.35) / 0.62)) * 3.0
                step = int(tone)
                frac = tone - step
                level = min(3, step + (1 if frac > threshold else 0))
                ramp = (0, 2, 3, 1)
                indices[row_offset + x] = ramp[level]
            else:
                bit = 0 if bw_pixels[x, y] < 128 else 1
                indices[row_offset + x] = (1 - bit) if invert else bit

    output = Image.new("P", grid)
    palette_data = list(INK) + list(CREAM) + list(OCHRE) + list(SOLAR) + [0, 0, 0] * 252
    output.putpalette(palette_data)
    output.frombytes(bytes(indices))
    output = output.resize((width * upscale, height * upscale), Image.NEAREST)
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / f"{name}.png"
    output.save(path, optimize=True)
    size_kb = path.stat().st_size / 1024
    yellow_pct = yellow_count / (width * height)
    print(
        f"{name:22s} {width * upscale}x{height * upscale}  "
        f"grid {width}x{height} x{upscale}  ink {dark:.0%}  yellow {yellow_pct:.0%}  {size_kb:.0f} KB"
    )


def save_pixel_case(
    *,
    name: str,
    source_key: str,
    crop: tuple[int, int, int, int] | None = None,
    grid: tuple[int, int] = (240, 180),
    upscale: int = 5,
    colors: int = 16,
    contrast: float = 1.12,
    saturation: float = 1.18,
    sharpness: float = 1.15,
    bayer_spread: int = 24,
) -> None:
    """Render a portfolio cover as authentic 16-colour Bayer-dithered pixel art."""
    source = Image.open(ensure_source(source_key)).convert("RGB")
    image = source.crop(crop) if crop is not None else source
    if contrast != 1.0:
        image = ImageEnhance.Contrast(image).enhance(contrast)
    if saturation != 1.0:
        image = ImageEnhance.Color(image).enhance(saturation)
    if sharpness != 1.0:
        image = ImageEnhance.Sharpness(image).enhance(sharpness)

    width, height = grid
    small = image.resize(grid, Image.LANCZOS)

    # Extract a crisp adaptive N-colour palette via median-cut.
    palette_img = small.quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)

    # Apply ordered 4x4 Bayer threshold offset before nearest-palette lookup
    # so shading forms clean retro pixel-art crosshatching rather than noise.
    if bayer_spread > 0:
        src_pixels = small.load()
        dithered = Image.new("RGB", grid)
        dst_pixels = dithered.load()
        for y in range(height):
            bayer_row = BAYER_4X4[y & 3]
            for x in range(width):
                offset = int((bayer_row[x & 3] / 16.0 - 0.5) * bayer_spread)
                r, g, b = src_pixels[x, y]
                dst_pixels[x, y] = (
                    0 if r + offset < 0 else (255 if r + offset > 255 else r + offset),
                    0 if g + offset < 0 else (255 if g + offset > 255 else g + offset),
                    0 if b + offset < 0 else (255 if b + offset > 255 else b + offset),
                )
        quantized = dithered.quantize(palette=palette_img, dither=Image.Dither.NONE)
    else:
        quantized = palette_img

    output = quantized.resize((width * upscale, height * upscale), Image.NEAREST)
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / f"{name}.png"
    output.save(path, optimize=True)
    size_kb = path.stat().st_size / 1024
    print(
        f"{name:22s} {width * upscale}x{height * upscale}  "
        f"grid {width}x{height} x{upscale}  {colors}c-bayer  {size_kb:.0f} KB"
    )


def save_accounting_case(
    *,
    name: str,
    source_key: str,
    grid: tuple[int, int] = (240, 180),
    upscale: int = 5,
    colors: int = 16,
) -> None:
    """Mount the 1200x630 Signal Ledger signboard cleanly into a 1200x900 4:3 pixel plate."""
    source = Image.open(ensure_source(source_key)).convert("RGB")
    canvas = Image.new("RGB", (1200, 900), (11, 11, 12))
    draw = ImageDraw.Draw(canvas)
    # Match the subtle dark architectural ledger grid across top & bottom bands.
    grid_colour = (24, 24, 26)
    for x in range(0, 1200, 48):
        draw.line([(x, 0), (x, 900)], fill=grid_colour, width=1)
    for y in range(0, 900, 48):
        draw.line([(0, y), (1200, y)], fill=grid_colour, width=1)

    # Paste main signboard body centered vertically and anchor hazard stripe at bottom.
    body = source.crop((0, 0, 1200, 600))
    stripe = source.crop((0, 604, 1200, 630))
    canvas.paste(body, (0, 126))
    canvas.paste(stripe, (0, 874))

    small = ImageEnhance.Sharpness(canvas).enhance(1.15).resize(grid, Image.LANCZOS)
    palette_img = small.quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    width, height = grid
    src_pixels = small.load()
    dithered = Image.new("RGB", grid)
    dst_pixels = dithered.load()
    for y in range(height):
        bayer_row = BAYER_4X4[y & 3]
        for x in range(width):
            offset = int((bayer_row[x & 3] / 16.0 - 0.5) * 10)
            r, g, b = src_pixels[x, y]
            dst_pixels[x, y] = (
                0 if r + offset < 0 else (255 if r + offset > 255 else r + offset),
                0 if g + offset < 0 else (255 if g + offset > 255 else g + offset),
                0 if b + offset < 0 else (255 if b + offset > 255 else b + offset),
            )
    quantized = dithered.quantize(palette=palette_img, dither=Image.Dither.NONE)
    output = quantized.resize((width * upscale, height * upscale), Image.NEAREST)
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / f"{name}.png"
    output.save(path, optimize=True)
    size_kb = path.stat().st_size / 1024
    print(
        f"{name:22s} {width * upscale}x{height * upscale}  "
        f"grid {width}x{height} x{upscale}  {colors}c-plate  {size_kb:.0f} KB"
    )


# ---------------------------------------------------------------------------
# PraBot — pixel-art Telegram chat, drawn in 1:1 pixel blocks, no photograph.
# ---------------------------------------------------------------------------

MESSAGES = [
    ("user", ["I NEED A WEBSITE", "FOR MY CAFÉ"]),
    ("bot", ["PRABOT · AI ADMIN", "LANDING + MENU", "TELEGRAM BOOKING"]),
    ("bot", ["ESTIMATE: 21 DAYS", "3 900 BYN · FIXED"]),
]
BUTTONS = ["CALCULATE", "BOOK A CALL"]


def ensure_handjet() -> Path:
    for candidate in HANJET_CANDIDATES:
        if candidate.exists():
            FONT_CACHE.mkdir(parents=True, exist_ok=True)
            target = FONT_CACHE / "handjet.ttf"
            if candidate != target:
                target.write_bytes(candidate.read_bytes())
            return target
    target = FONT_CACHE / "handjet.ttf"
    FONT_CACHE.mkdir(parents=True, exist_ok=True)
    print("downloading handjet font…")
    request = urllib.request.Request(
        HANDJET_URL, headers={"User-Agent": "digital-belarus-build/1.0 (design asset pipeline)"}
    )
    with urllib.request.urlopen(request, timeout=120) as response:  # noqa: S310
        target.write_bytes(response.read())
    return target


def load_font(path: Path, size: int, weight: int = 400) -> ImageFont.FreeTypeFont:
    font = ImageFont.truetype(str(path), size)
    try:
        font.set_variation_by_axes([weight])
    except Exception:  # noqa: BLE001 - non-variable fallback is fine
        pass
    return font


def mark_mask(size: int) -> Image.Image:
    mask = Image.new("L", (16, 16), 0)
    draw = ImageDraw.Draw(mask)
    for y, row in enumerate(MARK_STAR):
        for x, cell in enumerate(row):
            if cell == "#":
                draw.point((x, y), fill=255)
    return mask.resize((size, size), Image.NEAREST)


def draw_chat() -> None:
    """Hand-built multi-colour pixel-art Telegram chat UI: 600 x 450 at 2x = 1200 x 900."""
    grid = (600, 450)
    scale = 2
    image = Image.new("RGB", grid, INK)
    draw = ImageDraw.Draw(image)
    font_path = ensure_handjet()
    font_title = load_font(font_path, 18, 600)
    font_body = load_font(font_path, 12, 400)
    font_small = load_font(font_path, 10, 400)

    def outline(box: tuple[int, int, int, int], colour=INK_LINE, fill=None) -> None:
        x0, y0, x1, y1 = box
        if fill is not None:
            draw.rectangle([x0, y0, x1, y1], fill=fill)
        draw.rectangle([x0, y0, x1, y0], fill=colour)
        draw.rectangle([x0, y1, x1, y1], fill=colour)
        draw.rectangle([x0, y0, x0, y1], fill=colour)
        draw.rectangle([x1, y0, x1, y1], fill=colour)

    def text(x: int, y: int, value: str, font: ImageFont.FreeTypeFont, colour=CREAM) -> None:
        draw.text((x, y), value, font=font, fill=colour)

    # Chat frame and raised header bar.
    outline((14, 14, 586, 428), colour=INK_LINE, fill=INK_RAISED)
    draw.rectangle([15, 15, 585, 83], fill=INK_PANEL)
    draw.rectangle([15, 84, 585, 84], fill=OCHRE)

    # Back arrow.
    for index in range(7):
        draw.point((40 + index, 44 - index), fill=CREAM)
        draw.point((40 + index, 44 + index), fill=CREAM)

    # Avatar: solar-yellow square with the ink star.
    draw.rectangle([66, 26, 110, 70], fill=SOLAR)
    image.paste(INK, (74, 34, 104, 64), mark_mask(30))

    text(126, 30, "PRABOT", font_title, CREAM)
    draw.rectangle([128, 60, 133, 65], fill=ONLINE_GREEN)
    text(140, 56, "AI ADMINISTRATOR · ONLINE", font_small, CREAM_DIM)

    # Menu dots.
    for y in (38, 46, 54):
        draw.rectangle([550, y, 553, y + 3], fill=SOLAR)

    # User message (warm cream bubble, ink text, blue read-check marks).
    draw.rectangle([290, 102, 566, 164], fill=CREAM)
    text(308, 114, "I NEED A WEBSITE", font_body, INK)
    text(308, 134, "FOR MY CAFÉ", font_body, INK)
    text(494, 144, "10:42", font_small, OCHRE)
    # Crisp double pixel ticks.
    for dx in (0, 6):
        draw.line([(536 + dx, 150), (539 + dx, 153), (545 + dx, 147)], fill=CHECK_BLUE, width=1)

    # Bot message (dark panel bubble, solar accent left bar).
    outline((40, 178, 432, 272), colour=INK_LINE, fill=INK_PANEL)
    draw.rectangle([40, 178, 43, 272], fill=SOLAR)
    text(58, 188, "PRABOT · AI ADMINISTRATOR", font_small, SOLAR)
    text(58, 208, "LANDING PAGE + MENU", font_body, CREAM)
    text(58, 228, "TELEGRAM BOOKING", font_body, CREAM)
    text(58, 248, "READY TO START", font_body, ONLINE_GREEN)

    # Bot estimate card.
    outline((40, 286, 412, 346), colour=OCHRE, fill=INK_PANEL)
    text(58, 296, "ESTIMATE: 10 DAYS · 1 200 BYN", font_body, SOLAR)
    text(58, 320, "FIXED SCOPE · REGIONAL −25% AVAILABLE", font_small, CREAM_DIM)

    # Quick actions (primary solar-yellow + secondary outlined).
    x = 40
    for idx, label in enumerate(BUTTONS):
        width = int(font_body.getlength(label)) + 26
        if idx == 0:
            draw.rectangle([x, 360, x + width, 394], fill=SOLAR)
            text(x + 13, 368, label, font_body, INK)
        else:
            outline((x, 360, x + width, 394), colour=CREAM_DIM, fill=INK)
            text(x + 13, 368, label, font_body, CREAM)
        x += width + 14

    # Composer bar.
    outline((40, 398, 512, 422), colour=INK_LINE, fill=INK)
    draw.rectangle([58, 404, 61, 416], fill=SOLAR)
    text(74, 402, "MESSAGE", font_body, CREAM_DIM)
    draw.rectangle([522, 398, 566, 422], fill=SOLAR)
    # Send arrow (ink on solar-yellow button).
    draw.rectangle([532, 409, 546, 412], fill=INK)
    for index in range(6):
        draw.point((546 + index, 410 - index), fill=INK)
        draw.point((546 + index, 410 + index), fill=INK)

    # Instrument caption inside the footer margin.
    text(40, 433, "TELEGRAM · PIXEL UI · 16 COLOURS · 1200 × 900", font_small, CREAM_DIM)

    quantized = image.quantize(colors=16, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    output = quantized.resize((grid[0] * scale, grid[1] * scale), Image.NEAREST)
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / "case-prabot.png"
    output.save(path, optimize=True)
    print(
        f"{'case-prabot':22s} {grid[0] * scale}x{grid[1] * scale}  drawn-16c  {path.stat().st_size / 1024:.0f} KB"
    )


def parse_args() -> set[str] | None:
    parser = argparse.ArgumentParser(description="Generate 1-bit dithered assets in public/pixel/.")
    parser.add_argument(
        "--only",
        help="Comma-separated list of asset names to regenerate (e.g. case-tourist-volkovysk,case-reforma).",
    )
    args = parser.parse_args()
    if not args.only:
        return None
    return {item.strip() for item in args.only.split(",") if item.strip()}


def main() -> None:
    only = parse_args()
    print(f"ink #12100d · cream #ebe2d1 · output {OUT}")

    def wanted(name: str) -> bool:
        return only is None or name in only

    # Hero: wide lunar band with the astronaut silhouette on the left and the
    # rover tracks on the right. Crop is in source pixels (21067 x 3575).
    if wanted("hero-lunar"):
        save_asset(
            name="hero-lunar",
            source_key="moon",
            crop=(5700, 0, 18468, 3575),
            grid=(500, 140),
            upscale=4,
            target_dark=0.50,
            blur=0.6,
        )
    if wanted("hero-lunar-mobile"):
        save_asset(
            name="hero-lunar-mobile",
            source_key="moon",
            crop=(5000, 400, 7600, 2740),
            grid=(250, 225),
            upscale=4,
            target_dark=0.50,
            blur=0.5,
        )

    # Archival star atlas rendered as ink-on-cream engraving (cream-dominant:
    # ~25-30% ink coverage so it can sit behind content).
    if wanted("atlas"):
        save_asset(
            name="atlas",
            source_key="atlas",
            crop=(0, 80, 1920, 1400),
            grid=(533, 367),
            upscale=3,
            target_dark=0.30,
            blur=0.0,
            levels=(60, 190),
        )
    if wanted("atlas-square"):
        save_asset(
            name="atlas-square",
            source_key="atlas",
            crop=(150, 60, 1600, 1510),
            grid=(333, 333),
            upscale=3,
            target_dark=0.28,
            blur=0.0,
            levels=(60, 190),
        )

    # Founder portrait, spiced with solar yellow from the founder's jacket.
    if wanted("portrait"):
        save_portrait_spiced(
            name="portrait",
            source_key="portrait",
            crop=(0, 0, 460, 460),
            grid=(300, 300),
            upscale=3,
            target_dark=0.42,
            blur=0.4,
            invert=False,
        )
    if wanted("portrait-inverted"):
        save_portrait_spiced(
            name="portrait-inverted",
            source_key="portrait",
            crop=(0, 0, 460, 460),
            grid=(300, 300),
            upscale=3,
            target_dark=0.58,
            blur=0.4,
            invert=True,
        )

    # Case covers: 16-colour Bayer-dithered pixel art (240x180 grid x5 = 1200x900).
    if wanted("case-rubens"):
        save_pixel_case(
            name="case-rubens",
            source_key="rubens",
            crop=(100, 0, 1500, 1050),
            colors=16,
        )
    if wanted("case-accounting-volkovysk"):
        save_accounting_case(
            name="case-accounting-volkovysk",
            source_key="accounting-volkovysk",
            colors=16,
        )
    if wanted("case-tourist-volkovysk"):
        save_pixel_case(
            name="case-tourist-volkovysk",
            source_key="tourist-volkovysk",
            crop=(66, 0, 1133, 800),
            colors=16,
        )
    if wanted("case-happy-people"):
        save_pixel_case(
            name="case-happy-people",
            source_key="happy-people",
            crop=(0, 350, 1200, 1250),
            colors=16,
        )
    if wanted("case-day-night"):
        save_pixel_case(
            name="case-day-night",
            source_key="day-night",
            crop=(0, 315, 1080, 1125),
            colors=16,
        )
    if wanted("case-reforma"):
        save_pixel_case(
            name="case-reforma",
            source_key="reforma",
            crop=(0, 40, 960, 760),
            colors=16,
        )
    if wanted("case-yasna"):
        save_pixel_case(
            name="case-yasna",
            source_key="yasna",
            crop=(0, 200, 1200, 1100),
            colors=16,
        )
    if wanted("case-central-park"):
        save_pixel_case(
            name="case-central-park",
            source_key="cafe",
            crop=(0, 1400, 2268, 3101),
            colors=16,
        )
    if wanted("case-spadchyna"):
        save_pixel_case(
            name="case-spadchyna",
            source_key="pottery",
            crop=(400, 700, 3000, 2650),
            colors=16,
        )
    # Demo projects: Tavkor Plus (general contractor), Mell (lounge bar and
    # billiard hall), Brows / Ох Брови (brow and lash studio). Same 16-colour
    # Bayer pipeline as the client covers above.
    if wanted("case-tavkor-plus"):
        save_pixel_case(
            name="case-tavkor-plus",
            source_key="tavkor",
            crop=(540, 0, 1740, 900),
            colors=16,
        )
    if wanted("case-mell"):
        save_pixel_case(
            name="case-mell",
            source_key="mell",
            crop=(0, 450, 1200, 1350),
            colors=16,
        )
    if wanted("case-brows"):
        save_pixel_case(
            name="case-brows",
            source_key="brows",
            crop=(0, 280, 1184, 1168),
            colors=16,
        )

    if wanted("case-prabot"):
        draw_chat()


if __name__ == "__main__":
    main()
