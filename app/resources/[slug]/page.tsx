export const dynamic = 'force-dynamic'

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import { createServiceClient } from '@/lib/supabase/server'
import type { Article } from '@/lib/types'
import { ChecklistGate } from '@/components/checklist-gate'

interface Props {
  params: Promise<{ slug: string }>
}

async function getArticle(slug: string): Promise<Article | null> {
  try {
    const supabase = createServiceClient()
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .single()
    if (error) return null
    return data
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) return {}

  return {
    title: article.meta_title || article.title,
    description: article.meta_description || article.excerpt || undefined,
    alternates: { canonical: `https://spapiaudit.co.uk/resources/${slug}` },
    openGraph: {
      type: 'article',
      title: article.meta_title || article.title,
      description: article.meta_description || article.excerpt || undefined,
      url: `https://spapiaudit.co.uk/resources/${slug}`,
      publishedTime: article.published_at ?? undefined,
      modifiedTime: article.updated_at,
    },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) notFound()

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.published_at,
    dateModified: article.updated_at,
    publisher: {
      '@type': 'Organization',
      name: 'SPAPI Audit',
      url: 'https://spapiaudit.co.uk',
    },
    url: `https://spapiaudit.co.uk/resources/${slug}`,
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://spapiaudit.co.uk' },
      { '@type': 'ListItem', position: 2, name: 'Resources', item: 'https://spapiaudit.co.uk/resources' },
      { '@type': 'ListItem', position: 3, name: article.title, item: `https://spapiaudit.co.uk/resources/${slug}` },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Hero */}
      <section className="bg-[#0F172A] py-16 px-6">
        <div className="mx-auto max-w-[800px]">
          <nav className="flex items-center gap-2 text-xs text-[#64748B] mb-6">
            <Link href="/" className="hover:text-[#D4AF37] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/resources" className="hover:text-[#D4AF37] transition-colors">Resources</Link>
            <span>/</span>
            <span className="text-[#CBD5E1]">{article.title}</span>
          </nav>
          {article.category && (
            <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider mb-4 block">
              {article.category}
            </span>
          )}
          <h1 className="font-[family-name:var(--font-inter-tight)] font-bold text-3xl md:text-4xl text-white leading-tight mb-4">
            {article.title}
          </h1>
          {article.excerpt && (
            <p className="text-[#CBD5E1] text-lg leading-relaxed">{article.excerpt}</p>
          )}
          {article.published_at && (
            <time dateTime={article.published_at} className="mt-4 block text-sm text-[#64748B]">
              {new Date(article.published_at).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </time>
          )}
        </div>
      </section>

      {/* Article body */}
      <section className="py-16 px-6">
        <div className="mx-auto max-w-[800px]">
          <div className="prose prose-slate max-w-none prose-headings:font-[family-name:var(--font-inter-tight)] prose-headings:font-bold prose-headings:text-[#0F172A] prose-p:text-[#64748B] prose-p:leading-relaxed prose-a:text-[#D4AF37] prose-a:no-underline hover:prose-a:underline prose-strong:text-[#0F172A] prose-li:text-[#64748B]">
            <ReactMarkdown>{article.body}</ReactMarkdown>
          </div>

          <div className="mt-16 pt-8 border-t border-[#CBD5E1]">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <Link
                href="/resources"
                className="text-sm text-[#64748B] hover:text-[#D4AF37] transition-colors flex items-center gap-1"
              >
                ← Back to Resources
              </Link>
              <a
                href="https://cal.eu/solomon-drury-ptqfyt/sp-api-audit-consultation"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1e2d4a] transition-colors"
              >
                Book Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Checklist CTA */}
      <section className="py-16 px-6 bg-[#F8FAFC] border-t border-[#CBD5E1]">
        <div className="mx-auto max-w-[800px]">
          <ChecklistGate sourcePage={`/resources/${slug}`} />
        </div>
      </section>
    </>
  )
}
