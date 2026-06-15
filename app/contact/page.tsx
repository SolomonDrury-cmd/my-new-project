import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact-form'
import { CalInlineEmbed } from '@/components/cal-embed'

export const metadata: Metadata = {
  title: "Contact — Let's Discuss Your Readiness",
  description:
    "Get in touch to discuss your Amazon SP-API audit readiness. Book a consultation or send us a message and we'll respond within one business day.",
  alternates: { canonical: 'https://spapiaudit.co.uk/contact' },
}

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0F172A] py-20 px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#D4AF37] mb-6">
            Contact
          </div>
          <h1 className="font-[family-name:var(--font-inter-tight)] font-bold text-4xl md:text-5xl text-white leading-tight mb-6">
            Let&apos;s Discuss Your Readiness
          </h1>
          <p className="text-[#CBD5E1] text-lg max-w-lg leading-relaxed">
            Whether you are beginning your assessment preparation or facing an imminent review,
            get in touch and we will help you understand your next steps.
          </p>
        </div>
      </section>

      {/* Contact form + booking */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact form */}
            <div>
              <h2 className="font-[family-name:var(--font-inter-tight)] font-bold text-2xl text-[#0F172A] mb-2">
                Send a message
              </h2>
              <p className="text-[#64748B] text-sm mb-6">
                Prefer to write first? Use the form below and we&apos;ll be back in contact shortly.
              </p>
              <ContactForm sourcePage="/contact" />
            </div>

            {/* Cal.com booking */}
            <div>
              <h2 className="font-[family-name:var(--font-inter-tight)] font-bold text-2xl text-[#0F172A] mb-2">
                Book a Consultation
              </h2>
              <p className="text-[#64748B] text-sm mb-6">
                Book a 30-minute introductory call directly. Choose a time that works for you.
              </p>
              <div className="rounded-xl border border-[#CBD5E1] overflow-hidden">
                <CalInlineEmbed />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
