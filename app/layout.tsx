import type { Metadata } from 'next'
import { Inter, Inter_Tight } from 'next/font/google'
import './globals.css'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'SPAPI Audit — Amazon SP-API Audit Readiness Specialists',
    template: '%s | SPAPI Audit',
  },
  description:
    'Helping ecommerce software companies prepare for Amazon security assessments, restricted-role compliance requirements and governance reviews.',
  metadataBase: new URL('https://spapiaudit.co.uk'),
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://spapiaudit.co.uk',
    siteName: 'SPAPI Audit',
    title: 'SPAPI Audit — Amazon SP-API Audit Readiness Specialists',
    description:
      'Helping ecommerce software companies prepare for Amazon security assessments, restricted-role compliance requirements and governance reviews.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SPAPI Audit — Amazon SP-API Audit Readiness Specialists',
    description:
      'Helping ecommerce software companies prepare for Amazon security assessments, restricted-role compliance requirements and governance reviews.',
  },
  alternates: {
    canonical: 'https://spapiaudit.co.uk',
  },
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'SPAPI Audit',
  url: 'https://spapiaudit.co.uk',
  description:
    'Helping ecommerce software companies prepare for Amazon SP-API security assessments, restricted-role compliance requirements and governance reviews.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '232 Shooters Hill Road',
    addressLocality: 'London',
    postalCode: 'SE3 8UW',
    addressCountry: 'GB',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${interTight.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#0F172A] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
