import type { Metadata } from 'next'
import Link from 'next/link'
import { ChecklistGate } from '@/components/checklist-gate'
import { Badge } from '@/components/ui/badge'

export const metadata: Metadata = {
  title: 'SP-API Compliance Services',
  description:
    'Amazon SP-API readiness assessments, governance advisory, documentation support and ongoing compliance retainers for ecommerce software companies.',
  alternates: { canonical: 'https://spapiaudit.co.uk/services' },
}

const CAL_LINK = 'https://cal.eu/solomon-drury-ptqfyt/sp-api-audit-consultation'

const services = [
  {
    id: 'readiness-assessment',
    title: 'SP-API Readiness Assessment',
    price: '£2,500',
    popular: false,
    description:
      'A structured, expert-led review of your current security controls, governance posture and documentation against the requirements Amazon typically examines during an SP-API security assessment.',
    includes: [
      'Discovery workshop',
      'Governance review',
      'Policy review',
      'Security controls review',
      'Gap analysis',
      'Prioritised remediation roadmap',
    ],
    deliverables: ['Assessment report', 'Risk summary', 'Remediation roadmap'],
  },
  {
    id: 'audit-readiness-programme',
    title: 'Audit Readiness Programme',
    price: '£7,500–£12,500',
    popular: true,
    description:
      'Our most comprehensive engagement, designed to take your team from current state to full audit readiness. Combines deep assessment, documentation work, and hands-on advisory support throughout the preparation process.',
    includes: [
      'Full readiness assessment',
      'Governance review',
      'Documentation review',
      'Remediation support',
      'Weekly advisory sessions',
      'Evidence preparation support',
    ],
    deliverables: ['Readiness report', 'Remediation plan', 'Documentation guidance'],
  },
  {
    id: 'documentation-support',
    title: 'Security Documentation Support',
    price: 'From £1,500',
    popular: false,
    description:
      'Targeted support for teams that have a reasonable control framework in place but need help translating that into the documented policies, procedures and evidence packs that assessors expect to see.',
    includes: [
      'Policy drafting',
      'Procedure documentation',
      'Governance documentation',
      'Evidence preparation',
    ],
    deliverables: [],
  },
  {
    id: 'governance-retainer',
    title: 'Governance Retainer',
    price: 'From £1,500 / month',
    popular: false,
    description:
      'An ongoing advisory relationship for teams that have completed initial readiness work and want to maintain governance maturity, stay current with evolving requirements, and ensure continuous readiness.',
    includes: [
      'Monthly advisory sessions',
      'Documentation reviews',
      'Governance guidance',
      'Ongoing readiness support',
    ],
    deliverables: [],
  },
  {
    id: 'enterprise',
    title: 'Enterprise Engagements',
    price: 'Custom',
    popular: false,
    description:
      'Bespoke programmes for larger SaaS providers and marketplace infrastructure businesses with complex environments, multiple teams, or enterprise-scale governance requirements.',
    includes: ['Custom scope agreed with client'],
    deliverables: [],
  },
]

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'SP-API Compliance Services',
  url: 'https://spapiaudit.co.uk/services',
  itemListElement: [
    { '@type': 'ListItem', position: 1, item: { '@type': 'Service', name: 'SP-API Readiness Assessment', provider: { '@type': 'Organization', name: 'SPAPI Audit' }, offers: { '@type': 'Offer', price: '2500', priceCurrency: 'GBP' } } },
    { '@type': 'ListItem', position: 2, item: { '@type': 'Service', name: 'Audit Readiness Programme', provider: { '@type': 'Organization', name: 'SPAPI Audit' }, offers: { '@type': 'Offer', price: '7500', priceCurrency: 'GBP' } } },
    { '@type': 'ListItem', position: 3, item: { '@type': 'Service', name: 'Security Documentation Support', provider: { '@type': 'Organization', name: 'SPAPI Audit' }, offers: { '@type': 'Offer', price: '1500', priceCurrency: 'GBP' } } },
    { '@type': 'ListItem', position: 4, item: { '@type': 'Service', name: 'Governance Retainer', provider: { '@type': 'Organization', name: 'SPAPI Audit' }, offers: { '@type': 'Offer', price: '1500', priceCurrency: 'GBP' } } },
  ],
}

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      {/* Hero */}
      <section className="bg-[#0F172A] py-20 px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#D4AF37] mb-6">
            SP-API Compliance Services
          </div>
          <h1 className="font-[family-name:var(--font-inter-tight)] font-bold text-4xl md:text-5xl text-white leading-tight mb-6 max-w-2xl">
            SP-API Compliance Services
          </h1>
          <p className="text-[#CBD5E1] text-lg max-w-xl leading-relaxed">
            Amazon assessments evaluate more than technical controls — they also examine governance,
            operational processes and organisational maturity.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-[1200px] space-y-8">
          {services.map((service) => (
            <div
              key={service.id}
              className={`rounded-xl border p-8 ${
                service.popular
                  ? 'border-[#D4AF37] bg-[#0F172A]'
                  : 'border-[#CBD5E1] bg-white'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2
                      className={`font-[family-name:var(--font-inter-tight)] font-bold text-2xl ${
                        service.popular ? 'text-white' : 'text-[#0F172A]'
                      }`}
                    >
                      {service.title}
                    </h2>
                    {service.popular && (
                      <Badge className="bg-[#D4AF37] text-[#0F172A] text-xs font-semibold border-0">
                        Most Popular
                      </Badge>
                    )}
                  </div>
                  <p
                    className={`text-sm leading-relaxed max-w-xl ${
                      service.popular ? 'text-[#CBD5E1]' : 'text-[#64748B]'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>
                <div className="shrink-0">
                  <div
                    className={`font-[family-name:var(--font-inter-tight)] font-bold text-2xl ${
                      service.popular ? 'text-[#D4AF37]' : 'text-[#0F172A]'
                    }`}
                  >
                    {service.price}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3
                    className={`text-xs font-semibold uppercase tracking-wider mb-3 ${
                      service.popular ? 'text-[#D4AF37]' : 'text-[#0F172A]'
                    }`}
                  >
                    Includes
                  </h3>
                  <ul className="space-y-1.5">
                    {service.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm">
                        <svg
                          className={`mt-0.5 w-4 h-4 shrink-0 ${
                            service.popular ? 'text-[#D4AF37]' : 'text-[#D4AF37]'
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className={service.popular ? 'text-[#CBD5E1]' : 'text-[#64748B]'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {service.deliverables.length > 0 && (
                  <div>
                    <h3
                      className={`text-xs font-semibold uppercase tracking-wider mb-3 ${
                        service.popular ? 'text-[#D4AF37]' : 'text-[#0F172A]'
                      }`}
                    >
                      Deliverables
                    </h3>
                    <ul className="space-y-1.5">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm">
                          <svg
                            className="mt-0.5 w-4 h-4 shrink-0 text-[#D4AF37]"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className={service.popular ? 'text-[#CBD5E1]' : 'text-[#64748B]'}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <a
                  href={CAL_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition-colors ${
                    service.popular
                      ? 'bg-[#D4AF37] text-[#0F172A] hover:bg-[#c09d2e]'
                      : 'bg-[#0F172A] text-white hover:bg-[#1e2d4a]'
                  }`}
                >
                  Book Consultation
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Checklist CTA */}
      <section className="py-16 px-6 bg-[#F8FAFC] border-t border-[#CBD5E1]">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-[family-name:var(--font-inter-tight)] font-bold text-2xl text-[#0F172A] mb-3">
                Not sure where to start?
              </h2>
              <p className="text-[#64748B] leading-relaxed mb-6">
                Download our free SP-API Audit Readiness Checklist to understand the controls,
                documentation and governance requirements Amazon typically reviews.
              </p>
              <Link
                href="/pricing"
                className="text-sm text-[#D4AF37] font-medium hover:underline"
              >
                View pricing →
              </Link>
            </div>
            <ChecklistGate sourcePage="/services" />
          </div>
        </div>
      </section>
    </>
  )
}
