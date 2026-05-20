/**
 * JSON-LD injector. Renders a <script type="application/ld+json"> tag
 * with the given graph. Use as a child of <head> in the root layout.
 */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
