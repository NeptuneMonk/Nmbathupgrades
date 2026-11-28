/**
 * Real project photos from the shop. Alt text and categories come from the
 * approved manifest. Two stills are intentionally not published:
 * tub-to-shower-after-showerhead-corner-shelf (caulk blob) and
 * tub-to-shower-after-door-roller-hardware (unfinished ceiling paint).
 * They are not in public/gallery and they are not used as heroes.
 */
export type GalleryPhoto = {
  id: string;
  alt: string;
  /** Service slug this photo belongs on. */
  service: string;
  webp: string;
  jpg: string;
  width: number;
  height: number;
};

const photo = (
  id: string,
  alt: string,
  service: string,
  width: number,
  height: number,
): GalleryPhoto => ({
  id,
  alt,
  service,
  webp: `/gallery/${id}.webp`,
  jpg: `/gallery/${id}.jpg`,
  width,
  height,
});

export const galleryPhotos: GalleryPhoto[] = [
  photo(
    "tub-to-shower-after-open-solid-bench-seat",
    "Accessible tan solid-surface walk-in shower after a tub-to-shower conversion, with a solid built-in bench seat, stainless grab bars, and an open rain-glass sliding door",
    "tub-to-shower",
    800,
    1422,
  ),
  photo(
    "tub-to-shower-after-solid-bench-seat-closeup",
    "Close-up of the solid built-in bench seat and a stainless grab bar in a tan solid-surface accessible shower",
    "tub-to-shower",
    800,
    1422,
  ),
  photo(
    "tub-to-shower-after-rain-glass-door-closed",
    "Closed rain-glass sliding door on a tan solid-surface walk-in shower after a tub-to-shower conversion",
    "tub-to-shower",
    800,
    1422,
  ),
  photo(
    "walk-in-shower-gray-marble-black-glass",
    "Walk-in shower with gray marble-look tile, a black-framed sliding glass door, and matte black fixtures",
    "walk-in-showers",
    800,
    1067,
  ),
  photo(
    "walk-in-shower-calacatta-marble-rain-head-panel",
    "Walk-in shower in Calacatta marble-look tile with a rainfall head, body-spray panel, and tiled niche",
    "walk-in-showers",
    716,
    1069,
  ),
  photo(
    "walk-in-shower-calacatta-marble-niche-rain-head",
    "Calacatta marble-look walk-in shower with a recessed niche and rainfall shower head",
    "walk-in-showers",
    708,
    700,
  ),
  photo(
    "walk-in-shower-patterned-floor-black-glass",
    "Walk-in shower with white marble-look tile, a black sliding glass door, and patterned cement-tile floor",
    "walk-in-showers",
    708,
    692,
  ),
  photo(
    "bathroom-remodel-patterned-tile-walk-in-shower",
    "Finished bathroom remodel with a walk-in glass shower, patterned floor tile, and white vanity",
    "bathroom-remodels",
    708,
    702,
  ),
  photo(
    "bathroom-remodel-marble-shower-bench-vanity",
    "Bathroom remodel with a marble-look tiled shower and bench, greige vanity, and round mirror",
    "bathroom-remodels",
    708,
    700,
  ),
  photo(
    "vanity-white-quartz-arched-mirror-patterned-floor",
    "White quartz double-sink vanity with an arched black mirror and patterned cement-tile floor",
    "vanities-and-sinks",
    708,
    700,
  ),
  photo(
    "vanity-greige-shaker-round-mirror-marble-tile",
    "Greige shaker vanity with a white countertop, round mirror, and stone-look tile backsplash beside a window",
    "vanities-and-sinks",
    706,
    700,
  ),
  photo(
    "double-vanity-arched-mirrors-sage-walls",
    "Double vanity with a white countertop, sage walls, and two black arched mirrors",
    "vanities-and-sinks",
    708,
    698,
  ),
  photo(
    "double-vanity-white-quartz-closeup",
    "Close-up of a double vanity with white quartz-look counters and brushed-nickel faucets",
    "vanities-and-sinks",
    708,
    700,
  ),
  photo(
    "vanity-dark-cabinets-stone-top",
    "Dark cabinet vanity with a speckled stone countertop, undermount sink, and tall side cabinet",
    "vanities-and-sinks",
    710,
    700,
  ),
  photo(
    "mosaic-tile-floor-curved-glass-shower",
    "White and gray mosaic tile floor with a curved glass shower and a wall-mounted grab bar",
    "tile-and-flooring",
    710,
    700,
  ),
  photo(
    "accessibility-marble-shower-bench-handheld",
    "Tiled shower bench with a handheld shower in a marble-look and stone-texture surround",
    "accessibility",
    706,
    700,
  ),
];

export const heroPhoto = galleryPhotos[0];

export const heroImageSizes = "(min-width: 960px) 42vw, calc(100vw - 2rem)";
export const gridImageSizes = "(min-width: 960px) 30vw, (min-width: 720px) 46vw, calc(100vw - 2rem)";

/** 680px derivative plus the original. The smaller file is what phones download. */
export function photoSrcSet(photo: GalleryPhoto, ext: "webp" | "jpg"): string {
  return `/gallery/${photo.id}-680.${ext} 680w, /gallery/${photo.id}.${ext} ${photo.width}w`;
}

export function photosForService(slug: string): GalleryPhoto[] {
  return galleryPhotos.filter((item) => item.service === slug);
}

export const walkthrough = {
  mp4: "/video/tub-to-shower-after-walkthrough.mp4",
  webm: "/video/tub-to-shower-after-walkthrough.webm",
  poster: "/video/tub-to-shower-after-walkthrough-poster.jpg",
  width: 720,
  height: 1280,
  alt: "Walk-through of a finished tub-to-shower conversion: tan solid-surface accessible shower with a solid built-in bench seat, grab bars, and a rain-glass sliding door",
};
