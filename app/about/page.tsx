import type { Metadata } from 'next'
import Link from 'next/link'
import { ChecklistGate } from '@/components/checklist-gate'

export const metadata: Metadata = {
  title: 'About — Built by SaaS Operators',
  description:
    'SPAPI Audit is built by operators who understand ecommerce software, not generic compliance consultants. We help SaaS teams navigate Amazon SP-API assessments.',
  alternates: { canonical: 'https://spapiaudit.co.uk/about' },
}

const CAL_LINK = 'https://cal.eu/solomon-drury-ptqfyt/sp-api-audit-consultation'

const values = [
  {
    title: 'Ecommerce Domain Knowledge',
    body: 'We understand the operational reality of building and scaling SaaS platforms in the Amazon ecosystem — the architectural pressures, the growth challenges, and the compliance obligations that come with marketplace integration.',
  },
  {
    title: 'Practical Over Theoretical',
    body: "We don't deliver compliance frameworks you'll file and forget. Our work results in policies, processes and controls that your team can actually operate and evidence during an assessment.",
  },
  {
    title: 'Honest Assessment',
    body: 'We tell clients where they are, not where they want to be. That candour is what makes preparation effective — you can only fix gaps you know exist.',
  },
  {
    title: 'Proportionate Guidance',
    body: 'SP-API compliance does not require enterprise-scale security programmes. We help teams build the right things at the right scale for their business, without unnecessary overhead.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0F172A] py-20 px-6">
        <div className="mx-auto max-w-[1200px] max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#D4AF37] mb-6">
            About
          </div>
          <h1 className="font-[family-name:var(--font-inter-tight)] font-bold text-4xl md:text-5xl text-white leading-tight mb-6">
            Built By SaaS Operators, Not Generic Consultants
          </h1>
          <p className="text-[#CBD5E1] text-lg leading-relaxed max-w-2xl">
            SPAPI Audit exists because Amazon SP-API compliance advice should come from people who
            understand how ecommerce software companies actually work.
          </p>
        </div>
      </section>

      {/* Position statement */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="prose prose-lg max-w-none">
              <p className="text-[#64748B] leading-relaxed text-lg mb-6">
                Most compliance advisory is built around generic frameworks — ISO 27001 checklists,
                SOC 2 boilerplate, security programmes designed for enterprise organisations with
                large security teams and dedicated compliance functions.
              </p>
              <p className="text-[#64748B] leading-relaxed mb-6">
                Ecommerce SaaS companies face a different reality. You are typically a focused
                engineering team, operating fast, integrating deeply with marketplace infrastructure,
                and trying to maintain compliance alongside product development. The Amazon SP-API
                assessment process is designed for this context — and so is our approach.
              </p>
              <p className="text-[#64748B] leading-relaxed mb-6">
                We specialise exclusively in SP-API audit readiness and the governance requirements
                that surround it. That focus means we understand the specific controls Amazon
                examines, the documentation standards assessors expect, and the operational
                processes that support a successful review.
              </p>
              <p className="text-[#64748B] leading-relaxed">
                Our experience spans SaaS scaling challenges, marketplace integrations, access
                control architecture, vendor risk management, and the governance structures that
                hold it all together. We bring that experience to every engagement — helping teams
                prepare with clarity, not anxiety.
              </p>
            </div>

            <div className="space-y-6">
              {values.map((value) => (
                <div key={value.title} className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-6">
                  <h3 className="font-[family-name:var(--font-inter-tight)] font-semibold text-[#0F172A] text-base mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{value.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder section */}
      <section className="py-20 px-6 bg-[#F8FAFC] border-t border-[#CBD5E1]">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="font-[family-name:var(--font-inter-tight)] font-bold text-2xl text-[#0F172A] mb-12">
            The Team
          </h2>
          <div className="flex flex-col sm:flex-row gap-8 items-start max-w-2xl">
            {/* Founder photo placeholder */}
            <div className="shrink-0">
              <div className="w-24 h-24 rounded-xl bg-[#CBD5E1] flex items-center justify-center border border-[#CBD5E1]">
                {/* [PLACEHOLDER: Replace with founder photo] */}
                <svg className="w-10 h-10 text-[#64748B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </div>
            <div>
              {/* [PLACEHOLDER: Founder name, title, and bio] */}
              <h3 className="font-[family-name:var(--font-inter-tight)] font-semibold text-[#0F172A] text-lg mb-1">
                [Founder Name]
              </h3>
              <p className="text-sm text-[#D4AF37] font-medium mb-3">[Founder Title]</p>
              <p className="text-sm text-[#64748B] leading-relaxed">
                [Founder bio — to be completed by the owner. Describe background in ecommerce
                software, SaaS operations, marketplace integrations and governance. Keep it
                specific and credible — no generic claims.]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-[family-name:var(--font-inter-tight)] font-bold text-3xl text-[#0F172A] mb-4">
                Work with us
              </h2>
              <p className="text-[#64748B] leading-relaxed mb-6">
                Whether you are beginning your SP-API readiness journey or facing an imminent
                assessment, we can help. Book a consultation to discuss your situation.
              </p>
              <a
                href={CAL_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-[#0F172A] px-6 py-3 text-sm font-medium text-white hover:bg-[#1e2d4a] transition-colors"
              >
                Book Consultation
              </a>
            </div>
            <ChecklistGate sourcePage="/about" />
          </div>
        </div>
      </section>
    </>
  )
}
