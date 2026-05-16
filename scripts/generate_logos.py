"""Generate SPYNEX PNG brand assets.

Brand rules: PNG only, emerald neon glow, transparent backgrounds.
This script is committed for reproducibility — re-run with `python3 scripts/generate_logos.py`.
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont


SPYNEX = (0, 230, 138, 255)
SPYNEX_GLOW = (61, 255, 177, 255)
INK = (10, 12, 16, 255)

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "src" / "assets" / "logo"
PUB_DIR = ROOT / "public" / "logo"
SRC_DIR.mkdir(parents=True, exist_ok=True)
PUB_DIR.mkdir(parents=True, exist_ok=True)


def _glow(img: Image.Image, radius: int = 14, intensity: float = 1.6) -> Image.Image:
    glow = img.filter(ImageFilter.GaussianBlur(radius=radius))
    out = Image.new("RGBA", img.size, (0, 0, 0, 0))
    for _ in range(int(intensity)):
        out = Image.alpha_composite(out, glow)
    return Image.alpha_composite(out, img)


def make_icon(size: int = 512) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(canvas)

    pad = size // 10
    box = (pad, pad, size - pad, size - pad)

    # Hex/shield outer ring
    draw.rounded_rectangle(box, radius=size // 6, outline=SPYNEX, width=size // 32)

    # Inner gradient-like fill (translucent emerald)
    inner_pad = pad + size // 14
    draw.rounded_rectangle(
        (inner_pad, inner_pad, size - inner_pad, size - inner_pad),
        radius=size // 8,
        fill=(0, 230, 138, 28),
    )

    # Stylized X mark (SPYNEX cipher)
    cx, cy = size // 2, size // 2
    arm = size // 3
    stroke = size // 14

    draw.line((cx - arm, cy - arm, cx + arm, cy + arm), fill=SPYNEX, width=stroke)
    draw.line((cx + arm, cy - arm, cx - arm, cy + arm), fill=SPYNEX, width=stroke)

    # Central node
    dot = size // 18
    draw.ellipse((cx - dot, cy - dot, cx + dot, cy + dot), fill=SPYNEX_GLOW)

    return _glow(canvas, radius=size // 28, intensity=2)


def _load_font(size: int) -> ImageFont.FreeTypeFont:
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        "/usr/share/fonts/truetype/freefont/FreeSansBold.ttf",
    ]
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size=size)
    return ImageFont.load_default()


def make_wordmark(height: int = 256) -> Image.Image:
    font = _load_font(size=int(height * 0.78))
    text = "SPYNEX"

    # Measure
    tmp = Image.new("RGBA", (10, 10), (0, 0, 0, 0))
    bbox = ImageDraw.Draw(tmp).textbbox((0, 0), text, font=font, stroke_width=0)
    text_w = bbox[2] - bbox[0]
    text_h = bbox[3] - bbox[1]

    # Add wide tracking by drawing each glyph separately
    tracking = int(height * 0.12)
    width = text_w + tracking * (len(text) - 1) + height
    canvas = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    draw = ImageDraw.Draw(canvas)

    cursor_x = (width - (text_w + tracking * (len(text) - 1))) // 2
    baseline_y = (height - text_h) // 2 - bbox[1]
    for ch in text:
        ch_bbox = ImageDraw.Draw(tmp).textbbox((0, 0), ch, font=font)
        ch_w = ch_bbox[2] - ch_bbox[0]
        draw.text((cursor_x, baseline_y), ch, font=font, fill=SPYNEX)
        cursor_x += ch_w + tracking

    return _glow(canvas, radius=height // 18, intensity=2)


def main() -> None:
    icon = make_icon(512)
    wordmark = make_wordmark(256)

    for directory in (SRC_DIR, PUB_DIR):
        icon.save(directory / "spynex-icon.png", "PNG")
        wordmark.save(directory / "spynex-wordmark.png", "PNG")

    print(f"wrote: {SRC_DIR}/spynex-icon.png")
    print(f"wrote: {SRC_DIR}/spynex-wordmark.png")
    print(f"wrote: {PUB_DIR}/spynex-icon.png")
    print(f"wrote: {PUB_DIR}/spynex-wordmark.png")


if __name__ == "__main__":
    main()
