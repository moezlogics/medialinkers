/* eslint-disable @typescript-eslint/no-explicit-any */

const json = (d: unknown) => JSON.stringify(d).replace(/</g, "\u003c"); // "<" can never close the script tag

/**
 * Structured data. All schema.org nodes passed in are merged into one connected `@graph`
 * (they reference each other by `@id`); admin-written JSON-LD (`{ __raw }`) is output as is.
 */
export default function JsonLd({ data }: { data: any | any[] }) {
  const items = (Array.isArray(data) ? data : [data]).filter(Boolean);
  const raw = items.filter((d) => d.__raw).map((d) => d.__raw);
  const nodes = items
    .filter((d) => !d.__raw)
    .flatMap((d) => (Array.isArray(d["@graph"]) ? d["@graph"] : [d]))
    .map(({ "@context": _ctx, ...node }: any) => node); // eslint-disable-line @typescript-eslint/no-unused-vars
  return (
    <>
      {nodes.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json({ "@context": "https://schema.org", "@graph": nodes }) }} />}
      {raw.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(d) }} />
      ))}
    </>
  );
}
