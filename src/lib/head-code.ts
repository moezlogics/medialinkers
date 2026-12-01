import "server-only";
import * as cheerio from "cheerio";

export type HeadTags = {
  /** <meta name="…" content="…"> (verification tags etc.), rendered in <head> via the Metadata API */
  named: Record<string, string>;
  /** Other <meta> tags (property=, http-equiv=) and <link> tags, rendered as real head elements */
  metas: Record<string, string>[];
  links: Record<string, string>[];
  /** Everything else (scripts, noscript, custom HTML) */
  rest: string;
};

// HTML attribute names → React prop names for tags rendered as JSX
const REACT_PROPS: Record<string, string> = { "http-equiv": "httpEquiv", crossorigin: "crossOrigin", charset: "charSet", hreflang: "hrefLang", referrerpolicy: "referrerPolicy", fetchpriority: "fetchPriority", imagesrcset: "imageSrcSet", imagesizes: "imageSizes" };
const toProps = (a: Record<string, string>) => Object.fromEntries(Object.entries(a).map(([k, v]) => [REACT_PROPS[k] || k, v]));

/**
 * Splits admin-pasted "Code in <head>" into tags that must sit in the real <head>
 * (search-engine and social verification metas, links) and the remaining snippets.
 */
export function parseHeadCode(html = ""): HeadTags {
  const out: HeadTags = { named: {}, metas: [], links: [], rest: "" };
  if (!html.trim()) return out;
  const $ = cheerio.load(html, null, false);
  const rest: string[] = [];
  $.root()
    .contents()
    .each((_, el) => {
      const node = el as unknown as { type: string; tagName?: string };
      // domhandler marks <script> and <style> with their own node types
      if (node.type !== "tag" && node.type !== "script" && node.type !== "style") {
        if (node.type === "text" && $(el).text().trim()) rest.push($(el).text());
        return;
      }
      const tag = node.tagName?.toLowerCase();
      const attrs = { ...($(el).attr() || {}) } as Record<string, string>;
      if (tag === "meta") {
        if (attrs.name && attrs.content !== undefined && !attrs.property) out.named[attrs.name.trim()] = attrs.content;
        else if (attrs.charset === undefined && attrs.name !== "viewport") out.metas.push(toProps(attrs));
      } else if (tag === "link" && attrs.rel && attrs.href) {
        out.links.push(toProps(attrs));
      } else {
        rest.push($.html(el));
      }
    });
  out.rest = rest.join("\n");
  return out;
}
