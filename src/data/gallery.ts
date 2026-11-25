/**
 * TODO(owner): Replace each slot with a real project photo.
 * Set `src` to a file in `public/gallery/`, and set `alt` to a sentence about that photo.
 * Delete nothing else. Slots without `src` render as labeled placeholders.
 * Do not use stock photos. Do not add license numbers, years in business, or reviews here.
 */
export type GallerySlot = {
  id: string;
  title: string;
  note: string;
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
};

export const gallerySlots: GallerySlot[] = [
  {
    id: "tub-before",
    title: "Tub before a conversion",
    note: "Add a before photo of a bathtub you actually removed.",
  },
  {
    id: "tub-after",
    title: "Shower after a conversion",
    note: "Add the matching after photo from the same bathroom.",
  },
  {
    id: "walk-in",
    title: "Walk-in shower",
    note: "Add a photo that shows the entry, not a catalog image.",
  },
  {
    id: "remodel",
    title: "Full bathroom remodel",
    note: "Add a photo of a finished room your crew did.",
  },
  {
    id: "vanity",
    title: "Vanity and sink",
    note: "Add a photo of a vanity you installed.",
  },
  {
    id: "floor",
    title: "Bathroom floor",
    note: "Add a photo of tile or flooring you installed, including the doorway if you can.",
  },
  {
    id: "access",
    title: "Easier entry and a seat",
    note: "Add a photo of a grab bar, seat, or low entry you installed.",
  },
  {
    id: "detail",
    title: "Shower detail",
    note: "Add a close photo of a niche, valve, or bench from a real job.",
  },
];
