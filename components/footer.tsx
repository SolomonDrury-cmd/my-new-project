import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-[#CBD5E1] bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="font-[family-name:var(--font-inter-tight)] font-bold text-[#0F172A] text-lg tracking-tight mb-3">
              SPAPI<span className="text-[#D4AF37]">Audit</span>
            </div>
            <p className="text-sm text-[#64748B] leading-relaxed max-w-xs">
              Amazon SP-API audit readiness and compliance advisory for ecommerce software companies.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold text-[#0F172A] uppercase tracking-wider mb-4">Navigation</h3>
            <ul className="space-y-2">
              {[
                { href: '/services', label: 'Services' },
                { href: '/pricing', label: 'Pricing' },
                { href: '/resources', label: 'Resources' },
                { href: '/about', label: 'About' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-[#64748B] hover:text-[#D4AF37] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-xs font-semibold text-[#0F172A] uppercase tracking-wider mb-4">Legal</h3>
            <ul className="space-y-2 mb-6">
              {[
                { href: '/privacy', label: 'Privacy Policy' },
                { href: '/cookies', label: 'Cookie Policy' },
                { href: '/terms', label: 'Terms of Service' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-[#64748B] hover:text-[#D4AF37] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            {/* Contact placeholder */}
            <p className="text-sm text-[#64748B]">
              {/* [PLACEHOLDER: contact email] */}
              <a href="mailto:info@spapiaudit.co.uk" className="hover:text-[#D4AF37] transition-colors">
                info@spapiaudit.co.uk
              </a>
            </p>
          </div>
        </div>

        {/* Company info */}
        <div className="border-t border-[#CBD5E1] pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="text-xs text-[#64748B] space-y-1">
              <p>
                <strong className="text-[#0F172A]">Maia&apos;s Company Limited</strong>
              </p>
              <p>Registered office: 232 Shooters Hill Road, London, England, SE3 8UW</p>
              <p>
                Company number: 07017219 &nbsp;·&nbsp; ICO registration:{' '}
                {/* [PLACEHOLDER: ICO registration number — confirm before going live] */}
                <span className="italic">[ICO number — to be confirmed]</span>
              </p>
            </div>
            <p className="text-xs text-[#64748B] shrink-0">
              © {new Date().getFullYear()} Maia&apos;s Company Limited. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
