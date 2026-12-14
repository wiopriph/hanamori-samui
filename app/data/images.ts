// Generated list of photos in public/images. Each has a 640px-wide variant (<name>-640.webp) for phones.
export const images = {
  'counter': { w: 765, h: 1020 },
  'facade': { w: 1280, h: 1280 },
  'grilled-salmon': { w: 1440, h: 960 },
  'hero': { w: 765, h: 1020 },
  'rolls': { w: 765, h: 1020 },
  'sashimi-ice': { w: 1360, h: 907 },
  'sashimi-platter': { w: 765, h: 1020 },
  'shelves': { w: 765, h: 1020 },
  'shishamo': { w: 1440, h: 960 },
  'steak': { w: 1440, h: 960 },
} as const;

export type ImageName = keyof typeof images;

/** src/srcset/width/height for a photo; pass `sizes` on the <img> yourself. */
export function photo(name: ImageName) {
  const { w, h } = images[name];

  return {
    src: `/images/${name}.webp`,
    srcset: `/images/${name}-640.webp 640w, /images/${name}.webp ${w}w`,
    width: w,
    height: h,
  };
}
