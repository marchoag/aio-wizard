import { faqQuestions, pricing, SITE } from '@/lib/schema';

export default function HomePage() {
  return (
    <main>
      <section>
        <h1 id="hero-headline">{SITE.name}</h1>
        <p id="hero-subtitle">{SITE.description}</p>
      </section>

      {/*
        The Quick Answer FAQ. Each <h3> below MUST match a `Question.name`
        in the FAQPage JSON-LD verbatim, and MUST match the `## Quick Answer`
        bullets in /public/llms.txt. lib/schema.ts is the single source of
        truth — both this section and the JSON-LD read from `faqQuestions`.
      */}
      <section id="home-faq-quick-answer" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Common Questions</h2>
        <dl>
          {faqQuestions.map(({ q, a }) => (
            <div key={q}>
              <dt>
                <h3>{q}</h3>
              </dt>
              <dd>
                <p>{a}</p>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="pricing-heading">
        <h2 id="pricing-heading">Plans</h2>
        <ul>
          {pricing.map((tier) => (
            <li key={tier.id}>
              <h3>
                {tier.name} — ${tier.price.toLocaleString()}/month
              </h3>
              <p>{tier.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
