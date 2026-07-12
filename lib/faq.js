/**
 * lib/faq.js — the FAQ content, defined ONCE and used in two places:
 *
 *   1. Rendered as the visible FAQ section on the page.
 *   2. Serialized into the FAQPage JSON-LD structured data.
 *
 * SEO lesson: Google requires that FAQ structured data matches content that
 * is actually visible on the page. Keeping both in sync from a single
 * source of truth guarantees that — and avoids a manual-copy mistake that
 * could get the rich result ignored or penalized.
 *
 * `answer` is plain text (used in JSON-LD). If you add HTML to the visible
 * answer later, keep the JSON-LD version as its plain-text equivalent.
 */
export const FAQS = [
  {
    question: 'What is BMI?',
    answer:
      'BMI (Body Mass Index) is a simple screening measure that relates your weight to your height. It is calculated as weight in kilograms divided by height in meters squared (kg/m²). Health organizations such as the WHO use BMI ranges to classify adults as underweight, normal weight, overweight, or obese.',
  },
  {
    question: 'Is BMI accurate?',
    answer:
      'BMI is a useful population-level screening tool, but it has limitations for individuals. It does not distinguish between muscle and fat, so muscular athletes can score as "overweight" while people with low muscle mass can score "normal" despite excess body fat. It also does not account for age, sex, ethnicity, or fat distribution. Treat BMI as a starting point and consult a healthcare professional for a full assessment.',
  },
  {
    question: 'What is a healthy BMI range?',
    answer:
      'For most adults, a BMI between 18.5 and 24.9 is considered a healthy (normal) range by the World Health Organization. Below 18.5 is classified as underweight, 25.0 to 29.9 as overweight, and 30.0 or above as obese.',
  },
  {
    question: 'How do I lower my BMI?',
    answer:
      'Since BMI is driven by body weight, lowering it safely comes down to gradual weight loss: a modest calorie deficit, a balanced diet rich in whole foods, regular physical activity (both cardio and strength training), good sleep, and consistency over months rather than weeks. Aim for roughly 0.25–1 kg (0.5–2 lbs) per week and talk to a doctor before starting any major weight-loss program.',
  },
  {
    question: 'Does BMI apply to children and teenagers?',
    answer:
      'Not directly. For people aged 2–19, BMI is interpreted using age- and sex-specific percentile charts rather than the fixed adult categories, because body composition changes naturally with growth. This calculator uses the adult WHO categories, so it is intended for adults aged 20 and over.',
  },
  {
    question: 'Is my data stored anywhere?',
    answer:
      'No. This calculator runs entirely in your browser. Your height and weight are never sent to a server, stored, or shared — the page works even offline once loaded.',
  },
];
