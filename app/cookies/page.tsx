// OWNER: Please have this Cookie Policy reviewed by a solicitor before going live. Update the cookies list to reflect actual cookies in use.
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: "How SPAPI Audit (Maia's Company Limited) uses cookies and similar technologies.",
  alternates: { canonical: 'https://spapiaudit.co.uk/cookies' },
}

export default function CookiesPage() {
  return (
    <div className="py-20 px-6">
      <div className="mx-auto max-w-[800px]">
        <h1 className="font-[family-name:var(--font-inter-tight)] font-bold text-4xl text-[#0F172A] mb-3">
          Cookie Policy
        </h1>
        <p className="text-sm text-[#64748B] mb-10">Last updated: June 2025</p>

        <div className="prose prose-slate max-w-none prose-headings:font-[family-name:var(--font-inter-tight)] prose-headings:font-bold prose-headings:text-[#0F172A] prose-p:text-[#64748B] prose-p:leading-relaxed prose-li:text-[#64748B] prose-strong:text-[#0F172A]">

          <h2>1. What Are Cookies?</h2>
          <p>
            Cookies are small text files placed on your device when you visit a website. They are
            widely used to make websites work efficiently and to provide information to website owners.
          </p>

          <h2>2. How We Use Cookies</h2>
          <p>
            This website is operated by <strong>Maia&apos;s Company Limited</strong> (company number
            07017219, registered office: 232 Shooters Hill Road, London, England, SE3 8UW).
          </p>
          <p>We use the following categories of cookies:</p>

          <h3>Strictly necessary cookies</h3>
          <p>
            These are required for the website to function. They cannot be disabled. Examples include:
          </p>
          <ul>
            <li>
              <strong>admin_token</strong> — an httpOnly session cookie used to authenticate access to
              the admin panel. This cookie is only set when an administrator logs in. It is not set for
              ordinary visitors.
            </li>
          </ul>

          <h3>Third-party cookies</h3>
          <p>
            Some pages on this website embed third-party tools which may set their own cookies. These
            include:
          </p>
          <ul>
            <li>
              <strong>Cal.com</strong> — our booking tool. Cal.com may set cookies when you interact
              with the booking calendar embedded on the Contact page. Please refer to Cal.com&apos;s cookie
              policy for details.
            </li>
          </ul>

          {/* [PLACEHOLDER: If analytics are added (e.g. Plausible, PostHog, GA4), list them here
              and update the consent banner accordingly before going live] */}
          <p>
            <em>
              Note: This website does not currently use analytics cookies or advertising cookies.
              If analytics tools are added in future, this policy will be updated and a consent
              mechanism implemented as required.
            </em>
          </p>

          <h2>3. Managing Cookies</h2>
          <p>
            You can control cookies through your browser settings. Most browsers allow you to refuse
            or delete cookies. Please note that disabling strictly necessary cookies may affect how
            the website functions.
          </p>
          <p>
            Useful resources for managing cookies:
          </p>
          <ul>
            <li>Google Chrome: Settings → Privacy and Security → Cookies</li>
            <li>Mozilla Firefox: Options → Privacy &amp; Security → Cookies</li>
            <li>Safari: Preferences → Privacy → Cookies</li>
            <li>Microsoft Edge: Settings → Cookies and Site Permissions</li>
          </ul>

          <h2>4. Changes to This Policy</h2>
          <p>
            We may update this Cookie Policy as the website evolves. The &ldquo;last updated&rdquo; date at
            the top of this page indicates the most recent revision.
          </p>

          <h2>5. Contact</h2>
          <p>
            Questions about cookies or this policy:{' '}
            {/* [PLACEHOLDER: contact email] */}
            <em>[PLACEHOLDER — contact email]</em>
          </p>
        </div>
      </div>
    </div>
  )
}
