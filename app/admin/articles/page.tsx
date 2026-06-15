export const dynamic = 'force-dynamic'

import { createServiceClient } from '@/lib/supabase/server'
import Link from 'next/link'
import type { Article } from '@/lib/types'

async function getArticles() {
  const supabase = createServiceClient()
  const { data } = await supabase
    .from('articles')
    .select('id, title, slug, status, category, published_at, created_at')
    .order('created_at', { ascending: false })
  return (data ?? []) as Partial<Article>[]
}

export default async function AdminArticlesPage() {
  const articles = await getArticles()

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-inter-tight)] font-bold text-2xl text-[#0F172A]">Articles</h1>
          <p className="text-sm text-[#64748B] mt-0.5">{articles.length} total</p>
        </div>
        <Link
          href="/admin/articles/new"
          className="inline-flex items-center gap-2 rounded-md bg-[#0F172A] px-4 py-2 text-sm font-medium text-white hover:bg-[#1e2d4a] transition-colors"
        >
          + New Article
        </Link>
      </div>

      <div className="rounded-xl border border-[#CBD5E1] bg-white overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#F8FAFC] border-b border-[#CBD5E1]">
            <tr>
              {['Title', 'Slug', 'Category', 'Status', 'Published', 'Actions'].map((h) => (
                <th key={h} className="py-3 px-4 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {articles.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-center text-sm text-[#64748B]">
                  No articles yet.
                </td>
              </tr>
            ) : (
              articles.map((article) => (
                <tr key={article.id} className="border-b border-[#CBD5E1] last:border-0 hover:bg-[#F8FAFC] transition-colors">
                  <td className="py-3 px-4 text-sm font-medium text-[#0F172A] max-w-xs truncate">
                    {article.title}
                  </td>
                  <td className="py-3 px-4 text-sm text-[#64748B] font-mono text-xs max-w-[160px] truncate">
                    {article.slug}
                  </td>
                  <td className="py-3 px-4 text-sm text-[#64748B]">{article.category || '—'}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border ${
                        article.status === 'published'
                          ? 'bg-green-50 text-green-700 border-green-200'
                          : 'bg-gray-50 text-gray-600 border-gray-200'
                      }`}
                    >
                      {article.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-xs text-[#64748B]">
                    {article.published_at
                      ? new Date(article.published_at).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })
                      : '—'}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/admin/articles/${article.id}`}
                        className="text-xs font-medium text-[#D4AF37] hover:underline"
                      >
                        Edit
                      </Link>
                      {article.status === 'published' && (
                        <Link
                          href={`/resources/${article.slug}`}
                          target="_blank"
                          className="text-xs text-[#64748B] hover:text-[#0F172A] transition-colors"
                        >
                          View →
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
