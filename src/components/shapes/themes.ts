import type { ShapeName } from "./geometry";

/** Which mix of solids a page uses, so neighbouring pages don't look identical. */
export type ShapeTheme =
  | "default" | "seo" | "local" | "ai" | "social" | "content" | "web" | "ads" | "analytics" | "audit" | "work" | "contact";

/** Slots: [main, second, long, small, extra, base, accent]. */
export const THEMES: Record<ShapeTheme, { shapes: ShapeName[] }> = {
  default: { shapes: ["sphere", "dome", "capsule", "cube", "torus", "cylinder", "cone"] },
  seo: { shapes: ["torus", "cone", "capsule", "cube", "sphere", "cylinder", "pyramid"] },
  local: { shapes: ["cone", "dome", "cylinder", "sphere", "torus", "cube", "pyramid"] },
  ai: { shapes: ["sphere", "pyramid", "capsule", "torus", "cube", "dome", "cone"] },
  social: { shapes: ["torus", "sphere", "capsule", "cube", "dome", "cylinder", "cone"] },
  content: { shapes: ["cylinder", "dome", "capsule", "cube", "sphere", "pyramid", "torus"] },
  web: { shapes: ["cube", "pyramid", "capsule", "sphere", "cylinder", "dome", "torus"] },
  ads: { shapes: ["cone", "torus", "capsule", "cube", "sphere", "cylinder", "pyramid"] },
  analytics: { shapes: ["cylinder", "cube", "capsule", "sphere", "torus", "cone", "dome"] },
  audit: { shapes: ["torus", "sphere", "capsule", "cube", "cone", "dome", "pyramid"] },
  work: { shapes: ["pyramid", "sphere", "capsule", "cube", "torus", "cylinder", "cone"] },
  contact: { shapes: ["sphere", "torus", "capsule", "cube", "dome", "cone", "cylinder"] },
};

/** Maps a page slug to a theme. */
export function themeForPage(slug = ""): ShapeTheme {
  if (/contact/.test(slug)) return "contact";
  if (/case|work/.test(slug)) return "work";
  if (/blog|faq/.test(slug)) return "content";
  if (/smm|social/.test(slug)) return "social";
  if (/seo|pricing/.test(slug)) return "seo";
  return "default";
}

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
