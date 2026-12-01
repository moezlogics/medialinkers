/** Basic solids drawn as silver SVG illustrations (see PixelDefs). */
export const SHAPE_NAMES = ["sphere", "cube", "cone", "cylinder", "torus", "capsule", "pyramid", "dome"] as const;

export type ShapeName = (typeof SHAPE_NAMES)[number];
