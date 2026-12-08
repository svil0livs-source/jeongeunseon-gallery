"""
SURFACE & DETAIL — 여덟 컷을 원본에서 다시 잘라 냅니다.

사용법 (저장소 루트에서):
    python3 scripts/make-details.py

원본(public/artworks/*.jpg)에서 아래 좌표 그대로 잘라
public/artworks/details/ 에 3:2 비율 JPEG(quality 90)로 저장합니다.
좌표나 컷을 바꾸려면 CROPS만 고치고 이 스크립트를 다시 실행하세요.
"""

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = {
    "apples": ROOT / "public/artworks/apples.jpg",
    "mother": ROOT / "public/artworks/mother-and-daughter.jpg",
    "lakeside": ROOT / "public/artworks/lakeside-autumn.jpg",
    "leap": ROOT / "public/artworks/leap.jpg",
}
OUT = ROOT / "public/artworks/details"

# (파일 이름, 원본, x, y, 너비, 높이) — 모두 3:2
CROPS = [
    ("apples-highlight", "apples", 441, 314, 900, 600),
    ("daughter-hat", "mother", 409, 663, 900, 600),
    ("lantern-leaves", "lakeside", 0, 519, 900, 600),
    ("apples-green", "apples", 120, 1400, 780, 520),
    ("canal-water", "mother", 0, 760, 690, 460),
    ("lantern-water", "lakeside", 441, 826, 900, 600),
    ("leap-spray", "leap", 380, 1020, 900, 600),
    ("leap-dolphin", "leap", 600, 430, 900, 600),
]


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, key, x, y, w, h in CROPS:
        source = Image.open(SRC[key]).convert("RGB")
        width, height = source.size
        if x + w > width or y + h > height:
            raise SystemExit(f"{name}: 크롭 범위가 원본({width}x{height})을 벗어납니다")
        crop = source.crop((x, y, x + w, y + h))
        target = OUT / f"{name}.jpg"
        crop.save(target, quality=90, subsampling=1, optimize=True)
        print(f"{target.relative_to(ROOT)}  {crop.size[0]}x{crop.size[1]}")


if __name__ == "__main__":
    main()
