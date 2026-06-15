// OWNER: Please have these Terms of Service reviewed by a qualified solicitor before going live.
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: "Terms and conditions for use of the SPAPI Audit website and advisory services provided by Maia's Company Limited.",
  alternates: { canonical: 'https://spapiaudit.co.uk/terms' },
}

export default function TermsPage() {
  return (
    <div className="py-20 px-6">
      <div className="mx-auto max-w-[800px]">
        <h1 className="font-[family-name:var(--font-inter-tight)] font-bold text-4xl text-[#0F172A] mb-3">
          Terms of Service
        </h1>
        <p className="text-sm text-[#64748B] mb-10">Last updated: June 2025</p>

        <div className="prose prose-slate max-w-none prose-headings:font-[family-name:var(--font-inter-tight)] prose-headings:font-bold prose-headings:text-[#0F172A] prose-p:text-[#64748B] prose-p:leading-relaxed prose-li:text-[#64748B] prose-strong:text-[#0F172A]">

          <h2>1. About Us</h2>
          <p>
            This website is operated by <strong>Maia&apos;s Company Limited</strong>, a company registered
            in England and Wales (company number <strong>07017219</strong>), with a registered office
            at 232 Shooters Hill Road, London, England, SE3 8UW (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;Company&rdquo;).
          </p>

          <h2>2. Use of This Website</h2>
          <p>
            By accessing this website, you agree to these Terms. If you do not agree, please do not
            use this website.
          </p>
          <p>
            You may use this website for lawful purposes only. You must not use it in any way that
            violates applicable law, infringes the rights of others, or disrupts its operation.
          </p>

          <h2>3. Our Services</h2>
          <p>
            We provide advisory, consultancy, and documentation support services to help ecommerce
            software companies prepare for Amazon Selling Partner API (SP-API) security assessments
            and compliance reviews (&ldquo;Services&rdquo;).
          </p>
          <p>
            The specific scope, terms, fees, and deliverables of any engagement are agreed in a
            separate written agreement or statement of work between Maia&apos;s Company Limited and the
            client.
          </p>

          <h2>4. No Guarantee of Approval</h2>
          <p>
            Our Services are advisory in nature. We help clients improve their readiness for Amazon
            SP-API assessments by reviewing controls, governance, and documentation. However,{' '}
            <strong>
              we do not guarantee that any client will pass an Amazon assessment or receive any
              particular outcome
            </strong>
            . Assessment decisions are made solely by Amazon. Our Services reduce risk and improve
            readiness; they do not predetermine the result.
          </p>

          <h2>5. Intellectual Property</h2>
          <p>
            All content on this website — including text, graphics, design, and code — is owned by
            Maia&apos;s Company Limited or licensed to it. You may not reproduce, distribute, or create
            derivative works from this content without our prior written consent.
          </p>
          <p>
            Documents, templates, and materials produced specifically for a client engagement are
            subject to the terms of the relevant engagement agreement.
          </p>

          <h2>6. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, Maia&apos;s Company Limited shall not be liable for
            any indirect, incidental, special, consequential, or punitive damages arising from your
            use of this website or our Services, including but not limited to loss of data, loss of
            revenue, or loss of business.
          </p>
          <p>
            Nothing in these Terms excludes or limits our liability for fraud, death or personal
            injury caused by our negligence, or any other liability that cannot be excluded by law.
          </p>

          <h2>7. External Links</h2>
          <p>
            This website may contain links to third-party websites. We are not responsible for the
            content, privacy practices, or terms of those websites.
          </p>

          <h2>8. Governing Law</h2>
          <p>
            These Terms are governed by the laws of England and Wales. Any dispute arising from these
            Terms or your use of this website shall be subject to the exclusive jurisdiction of the
            courts of England and Wales.
          </p>

          <h2>9. Changes to These Terms</h2>
          <p>
            We may update these Terms from time to time. The &ldquo;last updated&rdquo; date at the top of
            this page indicates when the Terms were last revised. Continued use of the website after
            changes are posted constitutes acceptance of the updated Terms.
          </p>

          <h2>10. Contact</h2>
          <p>
            Questions about these Terms:{' '}
            {/* [PLACEHOLDER: contact email] */}
            <em>[PLACEHOLDER — contact email]</em>
          </p>
          <p>
            Maia&apos;s Company Limited<br />
            232 Shooters Hill Road<br />
            London, England<br />
            SE3 8UW
          </p>
        </div>
      </div>
    </div>
  )
}
