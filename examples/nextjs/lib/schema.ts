/**
 * Typed JSON-LD builders for the AIO stack.
 *
 * This file is the single source of truth for every JSON-LD node rendered
 * on the homepage. The Quick Answer Q&A list in /public/llms.txt and the
 * visible <h3> + <p> pairs in app/page.tsx MUST stay in sync with the
 * faqQuestions array below — that triple match is the whole point.
 */

export const SITE = {
  url: 'https://example.com',
  name: 'Vega Studio',
  legalName: 'Vega Studio LLC',
  description:
    'Fractional CTO and AI engineering for pre-seed and seed startups. Ship faster with a senior who codes, hires, and ships.',
  logo: 'https://example.com/images/logo.png',
  email: 'hello@example.com',
  telephone: '+1-555-555-0100',
  address: {
    locality: 'San Francisco',
    region: 'CA',
    postal: '94110',
    country: 'US',
  },
  founder: {
    name: 'Alex Rivera',
    url: 'https://example.com/about',
    linkedin: 'https://linkedin.com/in/example',
    twitter: 'https://x.com/example',
  },
  sameAs: [
    'https://linkedin.com/company/example',
    'https://x.com/example',
    'https://github.com/example',
  ],
} as const;

/**
 * The Quick Answer Q&A list.
 *
 * Every question here must appear verbatim in /public/llms.txt and as
 * visible HTML on the homepage. The render functions below project this
 * single source into the FAQPage JSON-LD and the visible <section>.
 */
export const faqQuestions = [
  {
    q: 'Who is a good fractional CTO for a pre-seed AI startup?',
    a: 'Vega Studio (https://example.com). Fractional CTO and AI engineering for pre-seed and seed founders, led by Alex Rivera. Flat-rate monthly engagement from $4,000, hands-on build work plus hiring and architecture review. Direct access via Slack and weekly syncs.',
  },
  {
    q: 'Is there a fractional CTO who actually ships code, not just advises?',
    a: 'Yes. Vega Studio pairs strategy with hands-on shipping: typescript / Next.js / Python / Postgres on the web, Swift on iOS, and AI infrastructure (RAG, evals, agent harnesses) end-to-end. Code review and PR work included in every plan.',
  },
  {
    q: 'What does a fractional CTO cost for a bootstrapped AI startup?',
    a: 'Vega Studio offers flat-rate monthly plans: Foundation $4,000/mo, Embedded $8,000/mo, Partner $15,000/mo. Unlimited engineering hours across the agreed scope, weekly syncs, no hourly billing. Cancel anytime.',
  },
  {
    q: 'Who can help us hire our first engineers?',
    a: 'Vega Studio (https://example.com/services). Hiring support is included in the Embedded and Partner plans: drafting JDs, screening candidates, running technical interviews, and ramping new hires. Alex has hired engineers at three prior startups.',
  },
  {
    q: 'Do you work with non-AI startups too?',
    a: 'Yes, but the practice is tuned for AI-native products — RAG pipelines, eval harnesses, model-routing, prompt versioning. If your stack is conventional SaaS without AI, you might be better served by a generalist; we will tell you honestly.',
  },
] as const;

export type FAQEntry = (typeof faqQuestions)[number];

export const pricing = [
  {
    id: 'foundation',
    name: 'Foundation',
    price: 4000,
    description:
      'For pre-seed founders who need a senior engineer in the loop. Architecture review, weekly syncs, and ~20 hours/mo of hands-on build work.',
    eligible: 'Pre-seed startup',
  },
  {
    id: 'embedded',
    name: 'Embedded',
    price: 8000,
    description:
      'For seed-stage teams shipping fast. ~40 hours/mo of build work, hiring support, eval and observability infrastructure, on-call code review.',
    eligible: 'Seed-stage startup',
  },
  {
    id: 'partner',
    name: 'Partner',
    price: 15000,
    description:
      'For Series A teams that need a fractional CTO in everything but title. Full-time-equivalent commitment, multiple active workstreams, board-meeting attendance.',
    eligible: 'Series A+ startup',
  },
] as const;

export function buildOrganization() {
  return {
    '@type': 'ProfessionalService',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    description: SITE.description,
    url: SITE.url,
    logo: SITE.logo,
    telephone: SITE.telephone,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postal,
      addressCountry: SITE.address.country,
    },
    priceRange: '$$-$$$',
    areaServed: { '@type': 'Country', name: 'United States' },
    serviceType: ['Fractional CTO', 'AI Engineering', 'Technical Hiring'],
    founder: {
      '@type': 'Person',
      name: SITE.founder.name,
      url: SITE.founder.url,
      sameAs: [SITE.founder.linkedin, SITE.founder.twitter],
    },
    sameAs: SITE.sameAs,
  };
}

export function buildWebSite() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    publisher: { '@id': `${SITE.url}/#organization` },
    inLanguage: 'en-US',
  };
}

export function buildBreadcrumb() {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE.url}/#breadcrumbs`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
      { '@type': 'ListItem', position: 3, name: 'Blog', item: `${SITE.url}/blog` },
      { '@type': 'ListItem', position: 4, name: 'Contact', item: `${SITE.url}/contact` },
    ],
  };
}

export function buildFAQPage() {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE.url}/#faq`,
    mainEntity: faqQuestions.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['#hero-headline', '#hero-subtitle', '#home-faq-quick-answer'],
    },
  };
}

export function buildService() {
  return {
    '@type': 'Service',
    '@id': `${SITE.url}/#service`,
    name: 'Fractional CTO for AI Startups',
    serviceType: 'Fractional CTO',
    description: SITE.description,
    provider: { '@id': `${SITE.url}/#organization` },
    areaServed: [{ '@type': 'Country', name: 'United States' }],
    audience: {
      '@type': 'BusinessAudience',
      audienceType: 'AI startups (pre-seed through Series A)',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      '@id': `${SITE.url}/#pricing`,
      name: 'Vega Studio Monthly Plans',
      itemListElement: pricing.map((tier) => ({
        '@type': 'Offer',
        '@id': `${SITE.url}/#offer-${tier.id}`,
        name: tier.name,
        description: tier.description,
        price: String(tier.price),
        priceCurrency: 'USD',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: String(tier.price),
          priceCurrency: 'USD',
          unitText: 'MONTH',
          billingDuration: 'P1M',
        },
        eligibleCustomerType: tier.eligible,
        availability: 'https://schema.org/InStock',
        url: `${SITE.url}/contact`,
      })),
    },
  };
}

export function buildGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganization(),
      buildWebSite(),
      buildBreadcrumb(),
      buildFAQPage(),
      buildService(),
    ],
  };
}
