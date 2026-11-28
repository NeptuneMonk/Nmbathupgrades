"""Render the social image and icons. Re-run if the brand colors change."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1] / "public"
SERIF = "/usr/share/fonts/truetype/noto/NotoSerif-Bold.ttf"
SANS = "/usr/share/fonts/truetype/macos/Inter-Medium.ttf"
PINE = (26, 63, 56)
COPPER = (138, 61, 29)
CREAM = (243, 238, 228)
MIST = (215, 227, 220)


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def og() -> None:
    image = Image.new("RGB", (1200, 630), PINE)
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, 18, 630), fill=COPPER)
    draw.text((78, 78), "BATHROOM UPGRADES  ·  ABERDEEN, SD", font=font(SANS, 28), fill=MIST)
    draw.text((74, 150), "NM Bath Upgrades", font=font(SERIF, 84), fill=CREAM)
    draw.rectangle((78, 280, 230, 286), fill=COPPER)
    draw.text((78, 320), "NM Construction LLC", font=font(SANS, 32), fill=CREAM)
    # Do not draw a street address or ZIP. That address is a private home.
    draw.text((78, 390), "Aberdeen, South Dakota", font=font(SANS, 32), fill=MIST)
    draw.text((78, 450), "(605) 290-6399", font=font(SERIF, 48), fill=CREAM)
    image.save(ROOT / "og.png", optimize=True)


def mark(size: int, destination: str) -> None:
    image = Image.new("RGB", (size, size), PINE)
    draw = ImageDraw.Draw(image)
    face = font(SERIF, int(size * 0.42))
    text = "NM"
    box = draw.textbbox((0, 0), text, font=face)
    width = box[2] - box[0]
    height = box[3] - box[1]
    draw.text(
        ((size - width) / 2 - box[0], (size - height) / 2 - box[1] - size * 0.04),
        text,
        font=face,
        fill=CREAM,
    )
    image.save(ROOT / destination, optimize=True)


if __name__ == "__main__":
    og()
    mark(32, "favicon-32.png")
    mark(180, "apple-touch-icon.png")
