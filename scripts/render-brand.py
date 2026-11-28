"""Render the social image and icons from the shop logo and a real project photo.

Re-run if the brand colors change. Do not draw a street address or ZIP.
"""

import io
import struct
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1] / "public"
LOGO = ROOT / "logo-mark.png"
PHOTO = ROOT / "gallery" / "tub-to-shower-after-open-solid-bench-seat.jpg"
SERIF = "/usr/share/fonts/truetype/noto/NotoSerif-Bold.ttf"
SANS = "/usr/share/fonts/truetype/macos/Inter-Medium.ttf"
SANS_BOLD = "/usr/share/fonts/truetype/macos/Inter-SemiBold.ttf"

PINE = (26, 63, 56)
COPPER = (138, 61, 29)
CREAM = (243, 238, 228)
MIST = (215, 227, 220)
def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def logo_on_pine(size: int) -> Image.Image:
    """Place the real diamond mark on the brand color, padded so it stays clear."""
    canvas = Image.new("RGB", (size, size), PINE)
    logo = Image.open(LOGO).convert("RGBA")
    logo = logo.crop(logo.getbbox())
    pad = max(1, round(size * 0.12))
    target = size - pad * 2
    logo.thumbnail((target, target), Image.Resampling.LANCZOS)
    x = (size - logo.width) // 2
    y = (size - logo.height) // 2
    canvas.paste(logo, (x, y), logo)
    return canvas


def monogram(size: int = 16) -> Image.Image:
    """Pixel NM on the brand color. The diamond letters turn to mush at 16px."""
    image = Image.new("RGB", (size, size), PINE)
    pixels = image.load()
    n = [
        "1001",
        "1101",
        "1011",
        "1001",
        "1001",
        "1001",
        "1001",
    ]
    m = [
        "10001",
        "11011",
        "10101",
        "10001",
        "10001",
        "10001",
        "10001",
    ]
    origin_y = (size - len(n)) // 2
    gap = 1
    total = len(n[0]) + gap + len(m[0])
    origin_x = (size - total) // 2
    for y, row in enumerate(n):
        for x, bit in enumerate(row):
            if bit == "1":
                pixels[origin_x + x, origin_y + y] = CREAM
    mx = origin_x + len(n[0]) + gap
    for y, row in enumerate(m):
        for x, bit in enumerate(row):
            if bit == "1":
                pixels[mx + x, origin_y + y] = CREAM
    return image


def save_ico(path: Path, images: list[Image.Image]) -> None:
    """ICO with one PNG per size, so 16px can differ from the larger marks."""
    blobs = []
    for image in images:
        buffer = io.BytesIO()
        image.save(buffer, format="PNG")
        blobs.append(buffer.getvalue())
    offset = 6 + 16 * len(blobs)
    entries = b""
    payload = b""
    for image, blob in zip(images, blobs):
        width = 0 if image.width >= 256 else image.width
        height = 0 if image.height >= 256 else image.height
        entries += struct.pack("<BBBBHHII", width, height, 0, 0, 1, 32, len(blob), offset)
        offset += len(blob)
        payload += blob
    path.write_bytes(struct.pack("<HHH", 0, 1, len(blobs)) + entries + payload)


def icons() -> None:
    # 16px keeps the letters readable. Larger sizes use the real logo file.
    small = monogram(16)
    mark32 = logo_on_pine(32)
    mark48 = logo_on_pine(48)
    mark32.save(ROOT / "favicon-32.png", optimize=True)
    logo_on_pine(180).save(ROOT / "apple-touch-icon.png", optimize=True)
    logo_on_pine(192).save(ROOT / "icon-192.png", optimize=True)
    logo_on_pine(512).save(ROOT / "icon-512.png", optimize=True)
    save_ico(ROOT / "favicon.ico", [small, mark32, mark48])


def favicon_svg() -> None:
    # Large letters, not the diamond. A tab icon is about 16px, and the diamond letters do not hold up there.
    svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="6" fill="#1a3f38"/>
  <text x="16" y="22" text-anchor="middle" fill="#f3eee4" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700">NM</text>
</svg>
"""
    (ROOT / "favicon.svg").write_text(svg)


def cover_crop(image: Image.Image, width: int, height: int, focus_y: float) -> Image.Image:
    scale = max(width / image.width, height / image.height)
    resized = image.resize((round(image.width * scale), round(image.height * scale)), Image.Resampling.LANCZOS)
    left = max(0, (resized.width - width) // 2)
    top = round((resized.height - height) * focus_y)
    top = max(0, min(top, resized.height - height))
    return resized.crop((left, top, left + width, top + height))


def wrapped(draw: ImageDraw.ImageDraw, text: str, face: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        trial = word if not current else f"{current} {word}"
        box = draw.textbbox((0, 0), trial, font=face)
        if box[2] - box[0] <= max_width:
            current = trial
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def og() -> None:
    photo = Image.open(PHOTO).convert("RGB")
    # Keep the solid bench in frame and leave the grab bar uncropped.
    picture = cover_crop(photo, 700, 630, focus_y=0.33)
    image = Image.new("RGB", (1200, 630), PINE)
    image.paste(picture, (0, 0))
    draw = ImageDraw.Draw(image)
    draw.rectangle((700, 0, 1200, 630), fill=PINE)
    draw.rectangle((700, 0, 708, 630), fill=COPPER)

    logo = Image.open(LOGO).convert("RGBA")
    logo = logo.crop(logo.getbbox())
    logo.thumbnail((108, 108), Image.Resampling.LANCZOS)

    title = font(SERIF, 42)
    service = font(SANS, 24)
    place = font(SANS, 22)
    phone = font(SERIF, 36)
    x = 744
    max_width = 1200 - x - 40
    service_lines = wrapped(
        draw,
        "Walk-in showers & tub-to-shower conversions",
        service,
        max_width,
    )
    block_height = 108 + 20 + 50 + 16 + 6 + 18 + len(service_lines) * 32 + 14 + 30 + 16 + 44
    y = max(36, (630 - block_height) // 2)
    image.paste(logo, (x, y), logo)
    y += 108 + 20
    draw.text((x, y), "NM Bath Upgrades", font=title, fill=CREAM)
    y += 50
    draw.rectangle((x, y, x + 92, y + 6), fill=COPPER)
    y += 22
    for line in service_lines:
        draw.text((x, y), line, font=service, fill=CREAM)
        y += 32
    y += 14
    draw.text((x, y), "Aberdeen & northeast South Dakota", font=place, fill=MIST)
    y += 46
    draw.text((x, y), "(605) 290-6399", font=phone, fill=CREAM)

    destination = ROOT / "og-image.jpg"
    image.save(destination, format="JPEG", quality=82, optimize=True, progressive=True)
    if destination.stat().st_size > 300_000:
        image.save(destination, format="JPEG", quality=72, optimize=True, progressive=True)


if __name__ == "__main__":
    icons()
    favicon_svg()
    og()
