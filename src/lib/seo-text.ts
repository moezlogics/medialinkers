/**
 * Meta title and description helpers, shared by the site and the admin preview.
 *
 * Titles never carry the site name after a separator ("… | Media Linkers"): each page
 * title stands on its own as a natural, keyword-first phrase.
 */

const SEPARATORS = /\s+[|•·–—-]\s+|\s*\|\s*/;

function normalise(text = "") {
  return text
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\*/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Removes the site name when it is tacked on after (or before) a separator and turns any
 * remaining " | " into natural punctuation:
 *   "Local SEO Services | Rank in Google Maps | Media Linkers" → "Local SEO Services: Rank in Google Maps"
 */
export function cleanTitle(raw: string, siteName = "Media Linkers") {
  let t = normalise(raw);
  if (!t) return t;
  const brand = siteName.trim().toLowerCase();
  const parts = t.split(SEPARATORS).map((p) => p.trim()).filter(Boolean);
  if (parts.length > 1) {
    // Drop pieces that are only the brand name (or the bare domain)
    const kept = parts.filter((p) => {
      const l = p.toLowerCase().replace(/\.(pk|com)$/, "");
      return l !== brand && l !== brand.replace(/\s+/g, "") && l !== "medialinkers";
    });
    const list = kept.length ? kept : parts.slice(0, 1);
    // Only "|" style separators are rewritten; dashes inside a title are kept as written
    t = list.length === 1 ? list[0] : rejoin(t, list);
  }
  return t.replace(/\s*[|:–—-]\s*$/, "").trim();
}

function rejoin(original: string, parts: string[]) {
  if (!/\|/.test(original)) {
    // Dash-separated title: keep the dash between the remaining parts
    return parts.join(" – ");
  }
  const [first, ...rest] = parts;
  return first.includes(":") ? [first, ...rest].join(", ") : `${first}: ${rest.join(", ")}`;
}

/** Search-friendly description: plain text, ~155 characters, cut at a sentence or word boundary. */
export function cleanDescription(raw = "", max = 160) {
  const t = normalise(raw);
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sentence = cut.lastIndexOf(". ");
  if (sentence >= 100) return cut.slice(0, sentence + 1);
  return cut.replace(/[\s,;:–—-]+\S*$/, "").replace(/[,;:–—-]$/, "") + "…";
}

/** First usable sentence-sized text from a list of candidates. */
export function firstText(...candidates: (string | undefined | null)[]) {
  for (const c of candidates) {
    const t = normalise(c || "");
    if (t.length >= 40) return t;
  }
  return normalise(candidates.find((c) => normalise(c || "")) || "");
}

/** Title for a service page when no meta title is set: "Local SEO" → "Local SEO Services in Pakistan". */
export function serviceTitle(title: string, heroTitle = "", country = "Pakistan") {
  const hero = normalise(heroTitle);
  if (hero.length >= 30 && hero.length <= 65) return hero;
  const t = normalise(title);
  const withService = /\b(services?|agency|management)\b/i.test(t) ? t : `${t} Services`;
  return new RegExp(country, "i").test(withService) ? withService : `${withService} in ${country}`;
}
