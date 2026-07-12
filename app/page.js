import BmiCalculator from '@/components/BmiCalculator';
import { BMI_CATEGORIES } from '@/lib/bmi';
import { FAQS } from '@/lib/faq';
import { SITE_URL, SITE_NAME } from '@/lib/site';

/**
 * Home page — a SERVER component (no 'use client'), so everything here is
 * pre-rendered to static HTML at build time. Crawlers see the full content
 * without running JavaScript. Only <BmiCalculator /> ships JS.
 *
 * SEO structure of this page:
 *   <h1>  BMI Calculator            ← exactly one h1, contains the keyword
 *   <h2>  What is BMI... / How BMI is calculated / BMI categories / FAQ
 *   <h3>  individual FAQ questions  ← logical heading hierarchy
 */

/* ── JSON-LD structured data ──────────────────────────────────────────────
 * Structured data is machine-readable info embedded as a JSON <script>.
 * Google reads it to enable "rich results":
 *   - WebApplication: describes this page as a free web tool.
 *   - FAQPage: built from the SAME array that renders the visible FAQ,
 *     so the markup always matches on-page content (a Google requirement).
 * Validate after deploying: https://search.google.com/test/rich-results
 */
const webAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: SITE_NAME,
  url: SITE_URL,
  description:
    'Free online BMI calculator. Enter height and weight in metric or imperial units to get your Body Mass Index and WHO weight category instantly.',
  applicationCategory: 'HealthApplication',
  operatingSystem: 'Any',
  browserRequirements: 'Requires JavaScript',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      {/* JSON-LD must be raw JSON inside a script tag — in React that
          requires dangerouslySetInnerHTML (safe here: we control the data
          and JSON.stringify escapes it). */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main>
        {/* ── Hero + calculator ───────────────────────────────────────── */}
        <header className="bg-gradient-to-b from-brand-50 to-slate-50 px-4 pb-14 pt-12 sm:pt-16">
          <div className="mx-auto max-w-xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              BMI Calculator
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
              Check your Body Mass Index in seconds. Enter your height and
              weight — metric or imperial — to see your BMI, your WHO weight
              category, and your healthy weight range.
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-xl">
            <BmiCalculator />
            <p className="mt-4 text-center text-xs text-slate-500">
              For adults aged 20+. This tool is informational and not a
              substitute for professional medical advice.
            </p>
          </div>
        </header>

        {/* ── SEO content ─────────────────────────────────────────────────
            Real, useful text below the tool. Search engines rank pages that
            answer the searcher's follow-up questions, not just bare tools. */}
        <article className="mx-auto max-w-2xl px-4 pb-16 pt-4">
        <section aria-labelledby="about-heading" className="mt-8">
          <h2 id="about-heading" className="text-2xl font-bold tracking-tight text-slate-900">
            What is a BMI calculator?
          </h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            A BMI calculator estimates your <strong>Body Mass Index</strong> —
            a screening number that relates your weight to your height. Health
            organizations such as the World Health Organization (WHO) use BMI
            ranges to classify adults as underweight, normal weight,
            overweight, or obese. It takes seconds to check and is a common
            first step in understanding whether your weight may pose health
            risks.
          </p>
        </section>

        <section aria-labelledby="formula-heading" className="mt-10">
          <h2 id="formula-heading" className="text-2xl font-bold tracking-tight text-slate-900">
            How BMI is calculated
          </h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            BMI divides your weight by the square of your height. The metric
            and imperial formulas give the same result:
          </p>
          {/* The formula as accessible text, styled like a code block */}
          <div className="mt-4 space-y-2">
            <p className="rounded-xl bg-slate-100 px-4 py-3 font-mono text-sm text-slate-800">
              BMI = weight (kg) ÷ height² (m²)
            </p>
            <p className="rounded-xl bg-slate-100 px-4 py-3 font-mono text-sm text-slate-800">
              BMI = 703 × weight (lb) ÷ height² (in²)
            </p>
          </div>
          <p className="mt-4 leading-relaxed text-slate-600">
            For example, someone who is 175&nbsp;cm tall and weighs
            70&nbsp;kg has a BMI of 70 ÷ 1.75² = <strong>22.9</strong>, which
            falls in the normal-weight range.
          </p>
        </section>

        <section aria-labelledby="categories-heading" className="mt-10">
          <h2 id="categories-heading" className="text-2xl font-bold tracking-tight text-slate-900">
            BMI categories (WHO)
          </h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            The World Health Organization defines these BMI ranges for adults
            aged 20 and over:
          </p>
          {/* A real <table> — semantic HTML that search engines can parse
              and sometimes show directly in results */}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[20rem] border-collapse overflow-hidden rounded-xl text-left text-sm ring-1 ring-slate-200">
              <thead>
                <tr className="bg-slate-100 text-slate-700">
                  <th scope="col" className="px-4 py-3 font-semibold">Category</th>
                  <th scope="col" className="px-4 py-3 font-semibold">BMI range</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {BMI_CATEGORIES.map((cat) => (
                  <tr key={cat.id}>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-2.5 font-medium text-slate-800">
                        {/* colored dot matching the gauge segment */}
                        <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${cat.color}`} />
                        {cat.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{cat.range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="faq-heading" className="mt-10">
          <h2 id="faq-heading" className="text-2xl font-bold tracking-tight text-slate-900">
            Frequently asked questions
          </h2>
          {/* Rendered from the SAME data as the FAQPage JSON-LD above —
              visible content and structured data always match. */}
          <div className="mt-4 divide-y divide-slate-200">
            {FAQS.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-slate-800 marker:hidden [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base font-semibold">{faq.question}</h3>
                  {/* plus/minus indicator, rotates when open */}
                  <span
                    aria-hidden="true"
                    className="text-xl font-light text-brand-600 transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
          </section>
        </article>
      </main>

      <footer className="border-t border-slate-200 bg-white px-4 py-8">
        <p className="mx-auto max-w-2xl text-center text-sm text-slate-500">
          © {new Date().getFullYear()} {SITE_NAME}. This calculator provides
          general information only and is not medical advice.
        </p>
      </footer>
    </>
  );
}
