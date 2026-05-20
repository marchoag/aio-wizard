/**
 * AIO head fragments that aren't covered by Next.js's Metadata API.
 *
 * Most of the AIO head block is emitted through the `metadata` export in
 * app/layout.tsx (robots, googleBot, authors, creator, publisher,
 * alternates.types for the llms-*.txt files, and the ai-content-declaration
 * via metadata.other). The pieces below are the leftovers Next can't model
 * cleanly:
 *
 *   - <link rel="help"> — no dedicated slot in Metadata API
 *   - additional rel="alternate" type="text/plain" entries beyond the
 *     basic set, if you want them with custom titles
 *
 * Render this inside the <head> in app/layout.tsx, alongside <JsonLd />.
 */
export function AIOHead() {
  return (
    <>
      <link rel="help" href="/llms.txt" type="text/plain" title="LLM Context" />
    </>
  );
}
