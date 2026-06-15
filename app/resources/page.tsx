export const dynamic = 'force-dynamic'

import type { Metadata } from 'next'
import Link from 'next/link'
import { createServiceClient } from '@/lib/supabase/server'
import type { Article } from '@/lib/types'
import { ChecklistGate } from '@/components/checklist-gate'

export const metadata: Metadata = {
  title: 'Resources — SP-API Audit & Compliance Guides',
  description:
    'Guides, articles and practical resources on Amazon SP-API audit readiness, governance, access controls, documentation and compliance for ecommerce SaaS companies.',
  alternates: { canonical: 'https://spapiaudit.co.uk/resources' },
}

async function getPublishedArticles(): Promise<Article[]> {
  try {
    const supabase = createServiceClient()
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('status', 'published')
      .order('published_at', { ascending: false })
    if (error) throw error
    return data ?? []
  } catch {
    return []
  }
}

export default async function ResourcesPage() {
  const articles = await getPublishedArticles()

  return (
    <>
      {/* Hero */}
      <section className="bg-[#0F172A] py-20 px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#D4AF37] mb-6">
            Resources
          </div>
          <h1 className="font-[family-name:var(--font-inter-tight)] font-bold text-4xl md:text-5xl text-white leading-tight mb-6">
            SP-API Compliance Resources
          </h1>
          <p className="text-[#CBD5E1] text-lg max-w-xl leading-relaxed">
            Practical guides on Amazon SP-API audit readiness, governance, documentation and
            security controls for ecommerce software teams.
          </p>
        </div>
      </section>

      {/* Articles grid */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-[1200px]">
          {articles.length === 0 ? (
            <p className="text-[#64748B] text-center py-16">Articles coming soon.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <Link
                  key={article.id}
                  href={`/resources/${article.slug}`}
                  className="group rounded-xl border border-[#CBD5E1] bg-white p-6 hover:border-[#0F172A] transition-colors flex flex-col"
                >
                  {article.category && (
                    <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider mb-3">
                      {article.category}
                    </span>
                  )}
                  <h2 className="font-[family-name:var(--font-inter-tight)] font-bold text-[#0F172A] text-lg leading-snug mb-3 group-hover:text-[#D4AF37] transition-colors">
                    {article.title}
                  </h2>
                  {article.excerpt && (
                    <p className="text-sm text-[#64748B] leading-relaxed flex-1 line-clamp-3">
                      {article.excerpt}
                    </p>
                  )}
                  {article.published_at && (
                    <time
                      dateTime={article.published_at}
                      className="mt-4 text-xs text-[#64748B]"
                    >
                      {new Date(article.published_at).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </time>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Checklist CTA */}
      <section className="py-16 px-6 bg-[#F8FAFC] border-t border-[#CBD5E1]">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-[family-name:var(--font-inter-tight)] font-bold text-2xl text-[#0F172A] mb-3">
                Download the SP-API Readiness Checklist
              </h2>
              <p className="text-[#64748B] leading-relaxed">
                A practical checklist of the controls, documentation and governance requirements
                Amazon typically reviews. Free to download.
              </p>
            </div>
            <ChecklistGate sourcePage="/resources" />
          </div>
        </div>
      </section>
    </>
  )
}
