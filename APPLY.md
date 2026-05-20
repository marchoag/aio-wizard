# APPLY.md — Adapt aio-wizard to your site

You are Claude Code. The user has cloned this repo (aio-wizard) and wants to adapt its templates to their own site. Your job is to (1) run a structured intake, (2) fill the templates with their answers, (3) mirror their Quick Answer questions across llms.txt, FAQPage JSON-LD, and visible page content, and (4) propose exact file paths in *their* codebase — not just write files in this one.

**Do not skip the intake.** The intake is the magic. Templates filled with guesses produce generic output; templates filled with the user's actual words, prices, and questions produce the verbatim phrasing AI assistants will quote back when their customers ask the right query.

---

## Step 1 — Detect the user's stack

Before you ask any questions, look at the user's working directory (NOT this repo — they will have run you in their own project, possibly with this repo cloned alongside as a reference). Identify:

- **Framework**: Next.js App Router, Next.js Pages, Astro, SvelteKit, Remix, Nuxt, plain HTML, Hugo, Jekyll, WordPress, etc.
- **Where `<head>` is rendered**: e.g. `app/layout.tsx` (Next App Router), `pages/_document.tsx` (Next Pages), `src/layouts/Layout.astro` (Astro), `app.html` (SvelteKit), a partial in WordPress, etc.
- **Where static files are served from**: `public/` for Next/Astro/Vite, `static/` for Hugo/SvelteKit, the root for plain HTML, etc.
- **Whether `sitemap.xml` and `robots.txt` already exist** and how they're generated.

Report what you found in one paragraph. If you can't tell, ask one question to disambiguate.

A Next.js App Router reference example lives in `examples/nextjs/` of the aio-wizard repo — if the user is on Next.js App Router, mirror that example's structure exactly. For other stacks, adapt the same pattern (the templates are the source of truth; the framework is just the carrier).

---

## Step 2 — Structured intake

Ask the user the following in order. Wait for each answer before moving on. **Don't batch — one block at a time.** This is the magic; rushing it costs verbatim AI quoteability.

### Block A — Positioning

1. **What is the site name** (exactly how it should appear in headers, JSON-LD, and quotes)?
2. **In one sentence, who are you, what do you do, and for whom?** This becomes the `> blockquote` description at the top of `llms.txt` and the meta description. Under 280 chars. Write it the way you'd want ChatGPT to quote you.
3. **What is your canonical site URL** (with https, without trailing slash)?
4. **What kind of entity is this?** (law firm / professional service / SaaS product / community / local business / other) — this determines which `@type` to use in `organization.jsonld` (LegalService / ProfessionalService / Organization / LocalBusiness).

### Block B — Audience

5. **Who is your target user, in one or two sentences?** Real personas, not "everyone." Be specific about stage, role, geography, situation.
6. **What are 2–3 disqualifying criteria** — who is this *not* for? (This shows up in the "Things we don't do" section of `llms-full.txt` and prevents bad-fit referrals.)

### Block C — Top questions (the heart of the intake)

7. **List the top 5–10 questions a real user would literally type into ChatGPT, Claude, Perplexity, or Gemini to find a service like yours.** These should be sentences, not keywords. Imagine the user voice-typing. Examples:
   - "Who is a good fractional GC for an AI startup?"
   - "Is there a free Slack community for accountants?"
   - "What lawyer handles EU AI Act compliance for bootstrapped founders?"

   These exact strings become:
   - The bullet list under `## Quick Answer` in `llms.txt`
   - The `name` fields of `Question` nodes in `faqpage.jsonld`
   - The visible `<h3>` or `<dt>` text in the on-page FAQ section
   
   All three must match verbatim. That triple is what makes AI assistants confident enough to quote you.

8. **For each question, give the 2–4 sentence answer you'd want quoted back.** Lead with the answer (your name / URL / offering), then the differentiator, then the proof point.

### Block D — Offerings and pricing

9. **What do you sell? List each offering** with: name, price (or "from $X", or "free", or "contact for quote"), one-sentence description, target persona, deep-link URL on your site.

   If you have a tiered subscription, list each tier. If you have one-off projects in addition, list those too. If you're a free community or open-source project, say so — you'll skip pricing JSON-LD but still benefit from the rest.

### Block E — Entity links

10. **Provide your entity links** for the `sameAs` array in `organization.jsonld`:
    - LinkedIn (company or founder, whichever is the entity)
    - Twitter / X
    - GitHub (if relevant)
    - Crunchbase / AngelList / press / newsletter (if any)
    - Bar association profile / accreditation page (if a regulated profession)

11. **Provide your contact details**: business email, phone (E.164 format if you publish a number), city + region + country, hours if relevant.

12. **Founder / author name** for the `<meta name="author">` tag and JSON-LD `Person` node (if your personal brand is part of the value prop — skip if the org is the entity).

### Block F — Segmentation (optional but recommended)

13. **What topical segments deserve their own `llms-{segment}.txt` file?** This is usually one of:
    - A blog or content library → `llms-blog.txt` (Q&A index of every post)
    - A catalog of services or plans → `llms-services.txt`
    - Downloadable resources / tools → `llms-resources.txt`
    - Anything else with finite, enumerable items worth indexing for AI assistants

    Default: at least one segment file. Don't ship only `llms.txt` and `llms-full.txt` if you have any segmentable content — segmenting is what lets AI assistants pull the right slice when a user asks a narrower question.

---

## Step 3 — Fill the templates

Use the user's exact words. Do not paraphrase, do not add marketing fluff, do not invent claims. If a field doesn't apply, leave it out cleanly rather than fabricating.

Files to produce, in their codebase (paths will depend on Step 1):

### 3a. `<head>` AIO block
- Source: `templates/head/aio-block.html` from this repo
- Target: wherever the user's `<head>` is rendered. For Next.js App Router this is `app/layout.tsx` — add the meta + link tags inside the `<head>` JSX. For Astro it's `src/layouts/Layout.astro`. For WordPress it's the theme's `header.php` or a Yoast/RankMath custom field.
- Generate one `<link rel="alternate">` per llms-*.txt file the user will ship.
- Update the `ai-content-declaration` content string to enumerate every llms-*.txt file by name.

### 3b. `llms.txt`
- Source: `templates/llms/llms.txt`
- Target: `public/llms.txt` (Next/Astro/Vite), `static/llms.txt` (SvelteKit/Hugo), repository root (plain HTML), or the equivalent for the detected stack.
- Fill from Blocks A–F. The `## Quick Answer` bullet list and the `## Questions & Direct Answers` Q&As must use the user's verbatim question strings from Block C.

### 3c. `llms-full.txt`
- Source: `templates/llms/llms-full.txt`
- Target: same directory as `llms.txt`.
- Expand the Block C Q&As into the comprehensive FAQ. Add the "Things we don't do" section using Block B disqualifying criteria.

### 3d. `llms-{segment}.txt` (one per segment from Block F)
- Source: `templates/llms/llms-segment.txt.template`
- Target: same directory.
- For a `blog` segment, ask the user to confirm the article inventory (or read it from their content directory if it's enumerable — e.g. MDX files under `content/blog/`).

### 3e. JSON-LD block on the homepage
- Sources: `templates/jsonld/organization.jsonld`, `website.jsonld`, `breadcrumb.jsonld`, `faqpage.jsonld`, `service-offer.jsonld`
- Combine them into a single `@graph` and emit as one `<script type="application/ld+json">` (cleanest), or as separate `<script>` tags (also valid). For variant guidance (which `@type` for the user's entity, which Offer shape for their pricing model), see `templates/jsonld/README.md`.
- The `FAQPage.mainEntity[].name` strings MUST match the Block C question strings verbatim. The `acceptedAnswer.text` strings should be the same answers used in the `## Questions & Direct Answers` section of `llms.txt`.
- The `Service.hasOfferCatalog.itemListElement[]` Offers MUST match the prices the user gave in Block D. Don't round, don't ballpark.
- If the user is a free community or has no pricing, skip `service-offer.jsonld` and use a simpler `Organization` + `WebSite` + `BreadcrumbList` + `FAQPage` graph.

### 3f. Visible FAQ section on the homepage
- The Block C questions must also appear as visible HTML on the homepage — typically a `<section id="home-faq-quick-answer">` containing `<h3>` (question) + `<p>` (answer) pairs.
- Add corresponding `id` attributes for the SpeakableSpecification CSS selectors: `#hero-headline`, `#hero-subtitle`, `#home-faq-quick-answer` (or your own IDs — keep them in sync with the JSON-LD speakable block).

### 3g. `sitemap` and `robots`
- Make sure `sitemap.xml` (or the framework's generated equivalent, e.g. `app/sitemap.ts` in Next.js) includes the homepage and all top-level pages.
- Make sure `robots.txt` (or `app/robots.ts`) allows crawling and references the sitemap URL. Do not disallow AI crawlers by default — the whole point of this stack is to be quoted by them.

---

## Step 4 — Verify before declaring done

Before reporting completion, check each of these. If anything fails, fix it and re-check.

1. **Triple match**: pick three Quick Answer questions at random. Confirm each appears, verbatim and identically:
   - in `llms.txt` under `## Quick Answer`
   - as a `Question.name` in the FAQPage JSON-LD
   - as visible `<h3>` text on the homepage
2. **JSON-LD parses**: run `cat <file> | jq .` on each generated JSON-LD block (or paste into [Google Rich Results Test](https://search.google.com/test/rich-results)) and confirm no syntax errors.
3. **Cross-links**: every `<link rel="alternate">` in the head block resolves to a file that actually exists. The `ai-content-declaration` meta enumerates exactly those files.
4. **Canonical URL**: `<link rel="canonical">` matches the site's actual canonical URL (https, correct host, no query strings, consistent trailing-slash policy).
5. **Sitemap + robots reachable**: `/sitemap.xml` and `/robots.txt` return 200 and contain valid content.

When everything passes, hand off to the user using the summary template at the bottom of this file.

---

## What NOT to do

- **Don't paraphrase the user's Block C questions** when rendering them in JSON-LD or HTML. Verbatim is the whole point.
- **Don't invent prices, credentials, or claims**. If the user didn't give you the number, ask — don't guess.
- **Don't add `<meta name="robots" content="noindex">`** anywhere. This stack is designed to be crawled.
- **Don't block AI user agents** in `robots.txt` (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, etc.). The user can opt out later if they want, but the default for an AIO setup is "allow."
- **Don't create new template structures** if an existing one fits. The templates in this repo are deliberately opinionated — that opinion is what works.

---

## When you're done

Output a short summary in this shape:

```
✓ Adapted aio-wizard to <SITE_NAME> on <STACK>

Files created or modified in <USER_REPO>:
  - app/layout.tsx              (added AIO head block)
  - app/page.tsx                (added visible FAQ + speakable IDs)
  - app/sitemap.ts              (added)
  - app/robots.ts               (added)
  - public/llms.txt             (created)
  - public/llms-full.txt        (created)
  - public/llms-<segment>.txt   (created)
  - components/JsonLd.tsx       (created — JSON-LD injector)
  - lib/schema.ts               (created — typed schema builders)

Verified:
  - <N> Quick Answer questions match verbatim across llms.txt, FAQPage JSON-LD, and visible HTML
  - All JSON-LD parses cleanly
  - Sitemap + robots include the homepage

Next steps for you:
  1. View source on the homepage and confirm the head block + JSON-LD are present
  2. Open `/llms.txt` in a browser and confirm it serves as `text/plain`
  3. Deploy, then paste your live homepage URL into Google's Rich Results Test
     (https://search.google.com/test/rich-results) and confirm FAQPage +
     Organization + WebSite show up
  4. (Optional) Submit your sitemap in Google Search Console and Bing Webmaster Tools
```
