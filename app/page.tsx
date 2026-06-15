import type { Metadata } from 'next'
import Link from 'next/link'
import { GovernanceDiagram } from '@/components/governance-diagram'
import { ChecklistGate } from '@/components/checklist-gate'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export const metadata: Metadata = {
  title: 'Amazon SP-API Audit Readiness Specialists | SPAPI Audit',
  description:
    'Helping ecommerce software companies prepare for Amazon security assessments, restricted-role compliance requirements and governance reviews.',
  alternates: { canonical: 'https://spapiaudit.co.uk' },
}

const CAL_LINK = 'https://cal.eu/solomon-drury-ptqfyt/sp-api-audit-consultation'

const trustIcons = [
  { label: 'Governance', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
  { label: 'Documentation', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
  { label: 'Risk Management', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' },
  { label: 'Access Controls', icon: 'M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z' },
  { label: 'Incident Response', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  { label: 'Vendor Management', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
  { label: 'Vulnerability Management', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
]

const checklistItems = [
  {
    title: 'Access Controls',
    description:
      'Documented role-based access policies, principle of least privilege, and regular access reviews across all systems that interact with SP-API data.',
  },
  {
    title: 'Multi-Factor Authentication',
    description:
      'MFA enforced for all administrative access and for accounts with access to sensitive customer or order data.',
  },
  {
    title: 'Incident Response Planning',
    description:
      'A documented incident response plan covering detection, containment, eradication, recovery, and notification procedures.',
  },
  {
    title: 'Vulnerability Management',
    description:
      'Regular vulnerability scanning, a defined patching cadence, and documented processes for triaging and remediating findings.',
  },
  {
    title: 'Vendor Risk Processes',
    description:
      'Formal third-party risk assessments for sub-processors and technology partners that have access to Amazon data.',
  },
  {
    title: 'Security Documentation',
    description:
      'An information security policy, acceptable use policy, and data classification framework that are current and endorsed by leadership.',
  },
  {
    title: 'Logging & Monitoring',
    description:
      'Centralised logging, defined retention periods, and alerting on anomalous access or data export activity.',
  },
  {
    title: 'Access Reviews',
    description:
      'Periodic formal reviews of who holds access to SP-API credentials and connected systems, with documented outcomes.',
  },
  {
    title: 'Secure Development Practices',
    description:
      'Code review processes, dependency scanning, and secure-by-default configuration standards for systems handling Amazon data.',
  },
  {
    title: 'Governance Frameworks',
    description:
      'Executive ownership of information security, a defined governance structure, and evidence of ongoing board-level oversight.',
  },
]

const processSteps = [
  { number: '01', title: 'Discovery', description: 'Understanding current state.' },
  { number: '02', title: 'Assessment', description: 'Review of controls and documentation.' },
  { number: '03', title: 'Gap Analysis', description: 'Identification of deficiencies.' },
  { number: '04', title: 'Remediation', description: 'Practical guidance and prioritisation.' },
  { number: '05', title: 'Evidence Preparation', description: 'Support with documentation and responses.' },
  { number: '06', title: 'Ongoing Support', description: 'Governance and readiness maintenance.' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#0F172A] overflow-hidden">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#D4AF37] mb-6">
              Amazon SP-API Specialists
            </div>
            <h1 className="font-[family-name:var(--font-inter-tight)] font-bold text-4xl md:text-5xl text-white leading-tight tracking-tight mb-6">
              Amazon SP-API Audit Readiness Specialists
            </h1>
            <p className="text-[#CBD5E1] text-lg leading-relaxed mb-8 max-w-lg">
              Helping ecommerce software companies prepare for Amazon security assessments,
              restricted-role compliance requirements and governance reviews.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={CAL_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#0F172A] hover:bg-[#c09d2e] transition-colors"
              >
                Book Consultation
              </a>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-md border border-white/20 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                View Services
              </Link>
            </div>
          </div>
          <div className="hidden md:flex items-center justify-center">
            <GovernanceDiagram />
          </div>
        </div>
      </section>

      {/* Trust section */}
      <section className="border-b border-[#CBD5E1] bg-[#F8FAFC] py-16 px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-inter-tight)] font-bold text-2xl text-[#0F172A] mb-3">
              Trusted by Ecommerce Software Teams
            </h2>
            <p className="text-[#64748B] max-w-xl mx-auto">
              Supporting platforms operating within Amazon&apos;s ecosystem, helping teams navigate
              security assessments and compliance requirements.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-6">
            {trustIcons.map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-2 text-center">
                <div className="w-10 h-10 rounded-lg border border-[#CBD5E1] flex items-center justify-center bg-white">
                  <svg className="w-5 h-5 text-[#64748B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                  </svg>
                </div>
                <span className="text-xs text-[#64748B] font-medium leading-tight">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem section */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-inter-tight)] font-bold text-3xl text-[#0F172A] mb-4">
              Why SP-API Assessments Become Difficult
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Documentation Gaps',
                body: "Many software companies discover they lack the policies, procedures and governance documentation required during review.",
                icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
              },
              {
                title: 'Operational Complexity',
                body: 'Rapid growth often creates inconsistent processes, fragmented controls and unclear ownership.',
                icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z',
              },
              {
                title: 'Assessment Pressure',
                body: 'Evidence requests, remediation requirements and security expectations can become overwhelming without specialist guidance.',
                icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
              },
            ].map((card) => (
              <div key={card.title} className="rounded-xl border border-[#CBD5E1] bg-white p-6 hover:border-[#D4AF37]/50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-[#0F172A] flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={card.icon} />
                  </svg>
                </div>
                <h3 className="font-[family-name:var(--font-inter-tight)] font-semibold text-[#0F172A] text-lg mb-2">
                  {card.title}
                </h3>
                <p className="text-[#64748B] text-sm leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="py-20 px-6 bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-inter-tight)] font-bold text-3xl text-[#0F172A] mb-4">
              How We Help
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'SP-API Readiness Assessment',
                body: "A structured review of your current controls, governance and documentation against Amazon's security expectations.",
              },
              {
                title: 'Governance & Compliance Advisory',
                body: 'Practical advisory support to build and mature the governance frameworks Amazon looks for during assessments.',
              },
              {
                title: 'Documentation Support',
                body: 'Policy drafting, procedure documentation and evidence preparation tailored to SP-API requirements.',
              },
              {
                title: 'Ongoing Compliance Retainers',
                body: 'Monthly advisory sessions and ongoing readiness support to maintain compliance as your platform evolves.',
              },
            ].map((service) => (
              <Link
                key={service.title}
                href="/services"
                className="group rounded-xl border border-[#CBD5E1] bg-white p-6 hover:border-[#0F172A] transition-colors"
              >
                <h3 className="font-[family-name:var(--font-inter-tight)] font-semibold text-[#0F172A] text-base mb-2 group-hover:text-[#D4AF37] transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{service.body}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#D4AF37]">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-md border border-[#0F172A] px-6 py-3 text-sm font-medium text-[#0F172A] hover:bg-[#0F172A] hover:text-white transition-colors"
            >
              View all services
            </Link>
          </div>
        </div>
      </section>

      {/* What Amazon Typically Expects */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-[family-name:var(--font-inter-tight)] font-bold text-3xl text-[#0F172A] mb-4">
                What Amazon Typically Expects
              </h2>
              <p className="text-[#64748B] leading-relaxed mb-6">
                Amazon&apos;s SP-API security assessments examine a broad range of controls, processes and
                governance maturity. Understanding what&apos;s expected is the first step to being ready.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={CAL_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-md bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1e2d4a] transition-colors"
                >
                  Book Consultation
                </a>
              </div>
            </div>
            <Accordion multiple={false} className="divide-y divide-[#CBD5E1]">
              {checklistItems.map((item) => (
                <AccordionItem key={item.title} value={item.title} className="border-0">
                  <AccordionTrigger className="text-sm font-medium text-[#0F172A] hover:text-[#D4AF37] py-4 [&>svg]:text-[#64748B]">
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-[#64748B] pb-4 leading-relaxed">
                    {item.description}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Process section */}
      <section className="py-20 px-6 bg-[#0F172A]">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center mb-14">
            <h2 className="font-[family-name:var(--font-inter-tight)] font-bold text-3xl text-white mb-4">
              A Structured Approach
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step) => (
              <div key={step.number} className="flex gap-4">
                <div className="shrink-0 w-10 h-10 rounded-full border border-[#D4AF37]/40 flex items-center justify-center">
                  <span className="text-xs font-bold text-[#D4AF37]">{step.number}</span>
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-inter-tight)] font-semibold text-white text-base mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checklist download */}
      <section id="checklist-download" className="py-20 px-6 border-b border-[#CBD5E1]">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-[family-name:var(--font-inter-tight)] font-bold text-3xl text-[#0F172A] mb-4">
                Free SP-API Audit Readiness Checklist
              </h2>
              <p className="text-[#64748B] leading-relaxed">
                Download our practical checklist covering the controls, documentation and governance
                requirements that Amazon typically reviews. A useful starting point for any team beginning
                their readiness journey.
              </p>
            </div>
            <ChecklistGate sourcePage="/" />
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 px-6 bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1200px] text-center">
          <h2 className="font-[family-name:var(--font-inter-tight)] font-bold text-3xl md:text-4xl text-[#0F172A] mb-4">
            Prepare Before The Assessment Begins
          </h2>
          <p className="text-[#64748B] text-lg max-w-xl mx-auto mb-8">
            Reduce risk, accelerate readiness and approach security reviews with confidence.
          </p>
          <a
            href={CAL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-[#0F172A] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#1e2d4a] transition-colors"
          >
            Schedule Consultation
          </a>
        </div>
      </section>
    </>
  )
}
