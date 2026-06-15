// OWNER: Please have this Privacy Policy reviewed by a qualified solicitor before going live.
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: "Maia's Company Limited privacy policy — how we collect, use and protect your personal data.",
  alternates: { canonical: 'https://spapiaudit.co.uk/privacy' },
}

export default function PrivacyPage() {
  return (
    <div className="py-20 px-6">
      <div className="mx-auto max-w-[800px]">
        <h1 className="font-[family-name:var(--font-inter-tight)] font-bold text-4xl text-[#0F172A] mb-3">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#64748B] mb-10">Last updated: June 2025</p>

        <div className="prose prose-slate max-w-none prose-headings:font-[family-name:var(--font-inter-tight)] prose-headings:font-bold prose-headings:text-[#0F172A] prose-p:text-[#64748B] prose-p:leading-relaxed prose-li:text-[#64748B] prose-strong:text-[#0F172A] prose-a:text-[#D4AF37]">

          <h2>1. Who We Are</h2>
          <p>
            This website is operated by <strong>Maia&apos;s Company Limited</strong>, a company registered
            in England and Wales (company number <strong>07017219</strong>), with a registered office at
            232 Shooters Hill Road, London, England, SE3 8UW (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;).
          </p>
          <p>
            We are the data controller for personal data collected through this website. Our ICO registration
            number is{' '}
            {/* [PLACEHOLDER: confirm ICO registration number before going live] */}
            <em>[ICO registration number — to be confirmed]</em>.
          </p>
          <p>
            Questions about this policy or your personal data should be directed to:{' '}
            {/* [PLACEHOLDER: contact/DPO email address] */}
            <a href="mailto:[PLACEHOLDER — contact email]">[PLACEHOLDER — contact email]</a>.
          </p>

          <h2>2. What Data We Collect</h2>
          <p>We collect personal data through the following means:</p>
          <h3>Contact and consultation forms</h3>
          <p>
            When you submit a contact form or book a consultation, we collect your name, company name,
            job title, email address, website URL, and any information you provide about your current
            situation or requirements.
          </p>
          <h3>Checklist download</h3>
          <p>
            When you request our free checklist, we collect your email address and, optionally, your
            name and company name.
          </p>
          <h3>Booking (Cal.com)</h3>
          <p>
            When you book a consultation via our calendar booking tool (provided by Cal.com), Cal.com
            collects your name, email address, and any details you provide in the booking form. Cal.com
            acts as a data processor on our behalf. Please also refer to Cal.com&apos;s privacy policy.
          </p>
          <h3>Usage data and cookies</h3>
          <p>
            We may collect standard server log data (IP address, browser type, pages visited, referrer)
            for security and operational purposes. Please see our Cookie Policy for details of cookies
            we use.
          </p>

          <h2>3. How We Use Your Data</h2>
          <p>We use the data we collect for the following purposes:</p>
          <ul>
            <li>To respond to your enquiry and provide the advisory services you have requested.</li>
            <li>To send you the checklist or other resources you have requested.</li>
            <li>To manage consultation bookings and follow up after meetings.</li>
            <li>To maintain records of our client relationships and service delivery.</li>
            <li>To improve the website and our services.</li>
            <li>To comply with legal obligations.</li>
          </ul>

          <h2>4. Lawful Basis for Processing</h2>
          <p>We rely on the following lawful bases under UK GDPR:</p>
          <ul>
            <li>
              <strong>Legitimate interests:</strong> for responding to enquiries, sending requested
              resources, and maintaining client relationships — where our interest in doing so does not
              override your interests or rights.
            </li>
            <li>
              <strong>Contract:</strong> where processing is necessary to perform a contract with you
              or take pre-contractual steps at your request.
            </li>
            <li>
              <strong>Legal obligation:</strong> where we are required by law to retain certain records.
            </li>
          </ul>

          <h2>5. Data Retention</h2>
          <p>
            We retain personal data for as long as necessary to fulfil the purposes for which it was
            collected and to comply with legal obligations. Enquiry and lead data is reviewed annually
            and deleted when no longer required. Client engagement records may be retained for up to
            seven years for legal and accounting purposes.
          </p>

          <h2>6. Data Sharing and Sub-processors</h2>
          <p>We share personal data with the following third-party processors:</p>
          <ul>
            <li>
              <strong>Supabase Inc.</strong> — our database provider, which stores form submissions and
              contact data.
            </li>
            <li>
              <strong>Resend Inc.</strong> — our transactional email provider, which delivers
              notification emails and checklist delivery emails.
            </li>
            <li>
              <strong>Cal.com, Inc.</strong> — our calendar booking provider.
            </li>
            <li>
              <strong>Vercel Inc.</strong> — our hosting provider.
            </li>
          </ul>
          <p>
            All processors are contractually bound to process personal data only on our instructions and
            in accordance with applicable data protection law.
          </p>
          <p>
            We do not sell personal data to third parties and do not use it for advertising purposes.
          </p>

          <h2>7. International Transfers</h2>
          <p>
            Some of our processors are based outside the UK/EEA. Where data is transferred
            internationally, we ensure appropriate safeguards are in place (for example, the UK
            International Data Transfer Agreement or equivalent standard contractual clauses).
          </p>

          <h2>8. Your Rights</h2>
          <p>Under UK GDPR, you have the following rights:</p>
          <ul>
            <li>The right to access the personal data we hold about you.</li>
            <li>The right to rectification of inaccurate data.</li>
            <li>The right to erasure (&ldquo;right to be forgotten&rdquo;) in certain circumstances.</li>
            <li>The right to restrict processing.</li>
            <li>The right to data portability.</li>
            <li>The right to object to processing based on legitimate interests.</li>
            <li>The right to lodge a complaint with the Information Commissioner&apos;s Office (ICO).</li>
          </ul>
          <p>
            To exercise any of these rights, please contact us at the email address above. We will
            respond within one calendar month.
          </p>

          <h2>9. Security</h2>
          <p>
            We implement appropriate technical and organisational measures to protect personal data
            against accidental loss, destruction, alteration, disclosure, or unauthorised access.
          </p>

          <h2>10. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. The &ldquo;last updated&rdquo; date at the
            top of this page indicates when the policy was last revised.
          </p>
        </div>
      </div>
    </div>
  )
}
