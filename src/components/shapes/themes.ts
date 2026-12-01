import type { ColorName, ShapeName } from "./geometry";

/** Which family of shapes and colours a section uses, so it matches what the page is about. */
export type ShapeTheme =
  | "default" | "seo" | "local" | "ai" | "social" | "content" | "web" | "ads" | "analytics" | "audit" | "work" | "contact"
  // On coloured cards (orange / lime backgrounds)
  | "accentCard" | "limeCard";

/**
 * Slots: shapes [big feature, half/arch, long, small, lobed, base, accent];
 * finishes [main, second, third, darker, fourth, light].
 */
/** Every theme uses the same silver finishes; only the shapes change with the page. */
const SILVER: ColorName[] = ["silver", "pearl", "chrome", "steel", "platinum", "pearl"];

export const THEMES: Record<ShapeTheme, { shapes: ShapeName[]; colors: ColorName[] }> = {
  default: { shapes: ["cookie12", "half", "pill", "squircle", "clover4", "arch", "sparkle"], colors: SILVER },
  seo: { shapes: ["cookie9", "quarter", "pill", "ring", "sunny", "arch", "triangle"], colors: SILVER },
  local: { shapes: ["cookie6", "arch", "pill", "circle", "clover4", "half", "heart"], colors: SILVER },
  ai: { shapes: ["sparkle", "cookie4", "pill", "ring", "flower", "arch", "sparkle"], colors: SILVER },
  social: { shapes: ["flower", "heart", "pill", "circle", "cookie12", "half", "heart"], colors: SILVER },
  content: { shapes: ["cookie9", "quarter", "pill", "squircle", "clover8", "half", "slanted"], colors: SILVER },
  web: { shapes: ["squircle", "triangle", "pill", "slanted", "cookie4", "arch", "diamond"], colors: SILVER },
  ads: { shapes: ["burst", "half", "pill", "triangle", "sunny", "ring", "diamond"], colors: SILVER },
  analytics: { shapes: ["quarter", "half", "pill", "ring", "cookie6", "arch", "squircle"], colors: SILVER },
  audit: { shapes: ["sunny", "half", "pill", "ring", "cookie12", "arch", "sparkle"], colors: SILVER },
  work: { shapes: ["burst", "arch", "pill", "triangle", "cookie9", "half", "diamond"], colors: SILVER },
  contact: { shapes: ["cookie6", "heart", "pill", "circle", "clover4", "arch", "sparkle"], colors: SILVER },
  accentCard: { shapes: ["cookie12", "half", "pill", "squircle", "clover4", "arch", "sparkle"], colors: SILVER },
  limeCard: { shapes: ["cookie12", "half", "pill", "squircle", "clover4", "arch", "sparkle"], colors: SILVER },
};

export const SHAPE_THEMES = Object.keys(THEMES) as ShapeTheme[];

/** Maps a service slug (or its main service slug) to a theme. */
export function themeForService(slug = "", parentSlug = ""): ShapeTheme {
  if (/local/.test(slug)) return "local";
  if (/(^|-)ai-|aeo|geo/.test(slug)) return "ai";
  const s = `${parentSlug} ${slug}`;
  if (/social|facebook|instagram|tiktok|linkedin/.test(s)) return "social";
  if (/content|writing|blog|copy/.test(s)) return "content";
  if (/web|wordpress|landing|design|development/.test(s)) return "web";
  if (/ppc|ads|google-ads|shopping|remarketing/.test(s)) return "ads";
  if (/analytic|report/.test(s)) return "analytics";
  if (/seo/.test(s)) return "seo";
  return "default";
}

/** Maps a page slug to a theme. */
export function themeForPage(slug = ""): ShapeTheme {
  if (/contact/.test(slug)) return "contact";
  if (/case|work/.test(slug)) return "work";
  if (/blog|faq/.test(slug)) return "content";
  if (/smm|social/.test(slug)) return "social";
  if (/seo|pricing/.test(slug)) return "seo";
  return "default";
}
