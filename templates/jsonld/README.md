# JSON-LD templates

Six standalone JSON-LD documents — paste directly into a `<script type="application/ld+json">` tag, or combine into a single `@graph` (cleaner). Each file is valid JSON; no editor-only keys to strip.

Replace `{{PLACEHOLDERS}}` with your values. The guidance below tells you what each file is for, when to pick which variant, and what to watch out for.

For an end-to-end working example that combines all of these into one graph, see [`examples/nextjs/lib/schema.ts`](../../examples/nextjs/lib/schema.ts).

---

## `organization.jsonld`

The entity behind the site — your company / firm / practice / community.

**Pick the most specific `@type` you can.** Schema.org's hierarchy is what lets AI Overviews disambiguate you from competitors. From most specific to fallback:

| Your situation                                  | `@type`                                                          |
| ----------------------------------------------- | ---------------------------------------------------------------- |
| Law firm                                        | `LegalService`                                                   |
| Solo consultant / fractional practice           | `ProfessionalService`                                            |
| Brick-and-mortar business                       | `LocalBusiness` (or a subtype like `Restaurant`, `MedicalClinic`) |
| SaaS / product company                          | `Organization` (consider also a separate `SoftwareApplication` node) |
| Community / nonprofit                           | `Organization` (with `audience` and member fields)               |
| Anything else                                   | `Organization`                                                   |

The `founder` block is optional. Include it if your personal brand is part of the value prop (most fractional practices), skip it if the org is the primary entity. For a richer Person + Organization linked pattern (where the founder has their own `Person` node with `@id`, credentials, and `sameAs`, referenced by the Organization), see [`examples/nextjs/lib/schema.ts`](../../examples/nextjs/lib/schema.ts) in this repo.

---

## `website.jsonld`

Lightweight WebSite node — associates your domain with your Organization. Reference the Organization by `@id` rather than duplicating fields.

The `potentialAction` SearchAction at the bottom is optional. Keep it if your site has a `/search?q=` route; remove it otherwise. When present, Google may surface a Sitelinks Search Box for branded queries.

---

## `breadcrumb.jsonld`

Top-level navigation breadcrumb. Even on a homepage with no parent, declaring a 3–5-item BreadcrumbList across your primary nav helps AI Overviews understand site structure.

List the 3–5 most important top-level destinations — typically Home, your core service hub, Resources, and Contact.

---

## `faqpage.jsonld`

**This is the highest-leverage node in the whole stack.** Every question here MUST appear verbatim in two other places:

1. Your `llms.txt` Quick Answer bullet list
2. Visible HTML on the homepage (`<h3>` or `<dt>` text)

That triple — llms.txt ↔ FAQPage ↔ visible HTML — is what makes AI assistants confident enough to quote you. Don't put questions here that aren't also in llms.txt; don't put questions in llms.txt that aren't here. Keep them in sync.

The embedded `SpeakableSpecification` tells voice assistants which CSS selectors hold the answer text. Update the selectors to match the IDs you use in your visible FAQ markup.

---

## `service-offer.jsonld`

`Service` + `OfferCatalog` + `Offer`. This is how you publish structured pricing that AI assistants will quote. Each `Offer` is one plan or one product.

Pick the right Offer shape per item:

| Pricing model                  | Shape                                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------------------ |
| Recurring subscription         | `Offer` with `priceSpecification.unitText` = `MONTH` or `YEAR` and `billingDuration` = `P1M` / `P1Y` |
| Fixed-fee project              | `Offer` with a single top-level `price` (no `unitText`)                                          |
| "From $X" / minimum-price      | `Offer` with `priceSpecification.minPrice` (no top-level `price`)                                |
| Free offering                  | `Offer` with `price` = `"0"` and `priceCurrency`                                                 |

The Offer-level `price` and `priceCurrency` are required for rich-results eligibility (where applicable).

If you're a free community or have no pricing, skip this file entirely.

---

## `speakable.jsonld`

Standalone `SpeakableSpecification`. Most of the time you'll embed the speakable block inside your `FAQPage` (see `faqpage.jsonld`). Use this standalone file only if you want speakable selectors at the page level — e.g. for a long-form article whose lede should be read aloud.

Good cases for the standalone form:

- Long-form article with a clearly quotable lede paragraph
- Landing page where the hero copy is the canonical short answer
- Press release / announcement where the first paragraph is the news

The selectors must match actual element IDs or classes on the rendered page.

---

## Combining into a single graph

Cleanest pattern: combine the nodes you're using into one `@graph` and emit as a single `<script type="application/ld+json">`. The Next.js example does this:

```js
{
  "@context": "https://schema.org",
  "@graph": [
    /* Organization */,
    /* WebSite */,
    /* BreadcrumbList */,
    /* FAQPage (with embedded Speakable) */,
    /* Service + OfferCatalog */
  ]
}
```

This dedupes the `@context` and lets nodes reference each other by `@id` cleanly. Multiple separate `<script>` tags are also valid — just more bytes.

---

## Validation

After deploying, run [Google's Rich Results Test](https://search.google.com/test/rich-results) on your homepage URL. You should see `Organization` (or your chosen subtype), `WebSite`, `BreadcrumbList`, `FAQPage`, and `Service` detected with no errors.

For stricter checking, run [Schema.org's validator](https://validator.schema.org/).
