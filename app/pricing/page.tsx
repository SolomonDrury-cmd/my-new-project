import type { Metadata } from 'next'
import { ChecklistGate } from '@/components/checklist-gate'
import { Badge } from '@/components/ui/badge'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export const metadata: Metadata = {
  title: 'Pricing — SP-API Audit Readiness',
  description:
    'Simple, transparent pricing for SP-API audit readiness assessments, governance advisory and compliance retainers. Structured for ecommerce software companies.',
  alternates: { canonical: 'https://spapiaudit.co.uk/pricing' },
}

const CAL_LINK = 'https://cal.eu/solomon-drury-ptqfyt/sp-api-audit-consultation'

const plans = [
  {
    title: 'Assessment',
    price: '£2,500',
    description: 'A one-off structured review of your controls, governance and documentation.',
    features: [
      'Discovery workshop',
      'Governance & policy review',
      'Security controls review',
      'Gap analysis report',
      'Remediation roadmap',
    ],
    popular: false,
    cta: 'Book Consultation',
  },
  {
    title: 'Readiness Programme',
    price: '£7,500–£12,500',
    description: 'Our full programme — assessment, remediation support and evidence preparation.',
    features: [
      'Everything in Assessment',
      'Documentation review',
      'Hands-on remediation support',
      'Weekly advisory sessions',
      'Evidence preparation support',
      'Readiness report',
    ],
    popular: true,
    cta: 'Book Consultation',
  },
  {
    title: 'Retainer',
    price: 'From £1,500/month',
    description: 'Ongoing advisory to maintain readiness as your platform evolves.',
    features: [
      'Monthly advisory sessions',
      'Documentation reviews',
      'Governance guidance',
      'Ongoing readiness support',
    ],
    popular: false,
    cta: 'Book Consultation',
  },
  {
    title: 'Enterprise',
    price: 'Custom',
    description: 'For larger SaaS providers and marketplace infrastructure businesses.',
    features: [
      'Bespoke scope',
      'Multi-team programmes',
      'Enterprise governance',
      'Custom deliverables',
    ],
    popular: false,
    cta: 'Get in Touch',
  },
]

const faqs = [
  {
    question: 'How long does preparation take?',
    answer:
      'It depends on your starting point. A focused Assessment typically takes two to three weeks from kick-off to delivery. A full Readiness Programme generally runs six to twelve weeks depending on the complexity of your environment and the volume of remediation work required. We will give you a more precise estimate after an initial scoping conversation.',
  },
  {
    question: 'Do you guarantee approval?',
    answer:
      'No. Amazon makes all approval decisions independently, and no adviser can guarantee the outcome of an assessment. What we can do is significantly improve your readiness — ensuring your controls, documentation and governance are in the strongest possible position before the assessment begins. Many of our clients go into assessments with far greater confidence as a result.',
  },
  {
    question: 'Do you perform penetration tests?',
    answer:
      'No — we are a governance and compliance advisory firm, not a penetration testing house. Our focus is on the controls, documentation, and organisational maturity that Amazon reviews. If a penetration test is required, we can help you understand the scope and recommend appropriate providers.',
  },
  {
    question: 'Can you help remediate findings?',
    answer:
      'Yes. Remediation support is a core part of our Readiness Programme. We will work with your team to prioritise findings, develop practical remediation plans, and support the implementation of policies, procedures and governance processes. For standalone remediations, we can scope an advisory engagement to match.',
  },
  {
    question: 'Do you work with non-UK companies?',
    answer:
      'Yes. SP-API assessments apply to software companies wherever they are registered. We work with ecommerce SaaS businesses across the UK, Europe, and internationally. Engagements are conducted remotely unless an on-site workshop is specifically requested.',
  },
  {
    question: 'What happens if we have already failed an assessment?',
    answer:
      'A prior failure is not unusual and is not an obstacle. We have experience supporting teams that have received adverse assessment outcomes — beginning with a thorough understanding of the specific findings, then building a structured remediation plan to address them. We can help you re-engage with the process from a stronger position.',
  },
]

export default function PricingPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <section className="bg-[#0F172A] py-20 px-6">
        <div className="mx-auto max-w-[1200px] text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#D4AF37] mb-6">
            Transparent Pricing
          </div>
          <h1 className="font-[family-name:var(--font-inter-tight)] font-bold text-4xl md:text-5xl text-white leading-tight mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-[#CBD5E1] text-lg max-w-xl mx-auto">
            Structured engagements designed for ecommerce software companies preparing for compliance reviews.
          </p>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {plans.map((plan) => (
              <div
                key={plan.title}
                className={`rounded-xl border flex flex-col p-6 ${
                  plan.popular
                    ? 'border-[#D4AF37] bg-[#0F172A]'
                    : 'border-[#CBD5E1] bg-white'
                }`}
              >
                <div className="mb-5">
                  <div className="flex items-center gap-2 mb-2">
                    <h2
                      className={`font-[family-name:var(--font-inter-tight)] font-bold text-lg ${
                        plan.popular ? 'text-white' : 'text-[#0F172A]'
                      }`}
                    >
                      {plan.title}
                    </h2>
                    {plan.popular && (
                      <Badge className="bg-[#D4AF37] text-[#0F172A] text-xs font-semibold border-0 shrink-0">
                        Most Popular
                      </Badge>
                    )}
                  </div>
                  <div
                    className={`font-[family-name:var(--font-inter-tight)] font-bold text-2xl mb-2 ${
                      plan.popular ? 'text-[#D4AF37]' : 'text-[#0F172A]'
                    }`}
                  >
                    {plan.price}
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${
                      plan.popular ? 'text-[#CBD5E1]' : 'text-[#64748B]'
                    }`}
                  >
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-2 flex-1 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <svg
                        className="mt-0.5 w-4 h-4 shrink-0 text-[#D4AF37]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={plan.popular ? 'text-[#CBD5E1]' : 'text-[#64748B]'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={CAL_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                    plan.popular
                      ? 'bg-[#D4AF37] text-[#0F172A] hover:bg-[#c09d2e]'
                      : 'bg-[#0F172A] text-white hover:bg-[#1e2d4a]'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-[#F8FAFC] border-t border-[#CBD5E1]">
        <div className="mx-auto max-w-[800px]">
          <h2 className="font-[family-name:var(--font-inter-tight)] font-bold text-3xl text-[#0F172A] mb-10 text-center">
            Frequently Asked Questions
          </h2>
          <Accordion multiple={false} className="divide-y divide-[#CBD5E1]">
            {faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question} className="border-0">
                <AccordionTrigger className="text-sm font-semibold text-[#0F172A] hover:text-[#D4AF37] py-5 text-left [&>svg]:text-[#64748B]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-[#64748B] pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Checklist CTA */}
      <section className="py-16 px-6 border-t border-[#CBD5E1]">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-[family-name:var(--font-inter-tight)] font-bold text-2xl text-[#0F172A] mb-3">
                Download the free readiness checklist
              </h2>
              <p className="text-[#64748B]">
                Understand the controls and governance requirements Amazon typically reviews before
                booking a consultation.
              </p>
            </div>
            <ChecklistGate sourcePage="/pricing" />
          </div>
        </div>
      </section>
    </>
  )
}
