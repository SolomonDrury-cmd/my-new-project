'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Article } from '@/lib/types'
import ReactMarkdown from 'react-markdown'

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

interface ArticleEditorProps {
  article?: Article
  isNew?: boolean
}

export function ArticleEditor({ article, isNew = false }: ArticleEditorProps) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [preview, setPreview] = useState(false)

  const [form, setForm] = useState({
    title: article?.title ?? '',
    slug: article?.slug ?? '',
    excerpt: article?.excerpt ?? '',
    body: article?.body ?? '',
    category: article?.category ?? '',
    meta_title: article?.meta_title ?? '',
    meta_description: article?.meta_description ?? '',
    status: article?.status ?? 'draft',
  })

  function update<K extends keyof typeof form>(key: K, value: typeof form[K]) {
    setForm((prev) => {
      const next = { ...prev, [key]: value }
      if (key === 'title' && isNew) {
        next.slug = slugify(value as string)
      }
      return next
    })
  }

  async function save() {
    setSaving(true)
    setError(null)
    try {
      const payload = {
        ...form,
        published_at:
          form.status === 'published' && !article?.published_at
            ? new Date().toISOString()
            : (article?.published_at ?? null),
      }

      const res = isNew
        ? await fetch('/api/admin/articles', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          })
        : await fetch(`/api/admin/articles/${article!.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          })

      if (!res.ok) {
        const d = await res.json()
        throw new Error(d.error ?? 'Save failed')
      }

      router.push('/admin/articles')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  async function deleteArticle() {
    if (!confirm('Delete this article? This cannot be undone.')) return
    setDeleting(true)
    await fetch(`/api/admin/articles/${article!.id}`, { method: 'DELETE' })
    router.push('/admin/articles')
    router.refresh()
  }

  const inputClass =
    'w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition'
  const labelClass = 'block text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-1'

  return (
    <div className="space-y-6">
      {/* Title + Slug */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Title *</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
            className={inputClass}
            placeholder="Article title"
          />
        </div>
        <div>
          <label className={labelClass}>Slug</label>
          <input
            type="text"
            value={form.slug}
            onChange={(e) => update('slug', e.target.value)}
            className={inputClass}
            placeholder="url-slug"
          />
        </div>
      </div>

      {/* Excerpt */}
      <div>
        <label className={labelClass}>Excerpt</label>
        <textarea
          value={form.excerpt}
          onChange={(e) => update('excerpt', e.target.value)}
          rows={2}
          className={inputClass}
          placeholder="Short summary (shown on resources index)"
        />
      </div>

      {/* Body */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className={labelClass}>Body (Markdown) *</label>
          <button
            type="button"
            onClick={() => setPreview(!preview)}
            className="text-xs font-medium text-[#D4AF37] hover:underline"
          >
            {preview ? 'Edit' : 'Preview'}
          </button>
        </div>
        {preview ? (
          <div className="rounded-md border border-[#CBD5E1] p-4 min-h-[300px] prose prose-sm max-w-none prose-headings:text-[#0F172A] prose-p:text-[#64748B] overflow-auto">
            <ReactMarkdown>{form.body}</ReactMarkdown>
          </div>
        ) : (
          <textarea
            value={form.body}
            onChange={(e) => update('body', e.target.value)}
            rows={18}
            className={`${inputClass} font-mono text-xs`}
            placeholder="Article body in Markdown…"
          />
        )}
      </div>

      {/* Category + Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Category</label>
          <input
            type="text"
            value={form.category}
            onChange={(e) => update('category', e.target.value)}
            className={inputClass}
            placeholder="e.g. Governance, Access Controls"
          />
        </div>
        <div>
          <label className={labelClass}>Status</label>
          <select
            value={form.status}
            onChange={(e) => update('status', e.target.value as Article['status'])}
            className={inputClass}
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
      </div>

      {/* SEO */}
      <div className="rounded-xl border border-[#CBD5E1] p-4 space-y-3">
        <h3 className="text-xs font-semibold text-[#0F172A] uppercase tracking-wider">SEO</h3>
        <div>
          <label className={labelClass}>Meta title</label>
          <input
            type="text"
            value={form.meta_title}
            onChange={(e) => update('meta_title', e.target.value)}
            className={inputClass}
            placeholder="SEO title (defaults to article title)"
          />
        </div>
        <div>
          <label className={labelClass}>Meta description</label>
          <textarea
            value={form.meta_description}
            onChange={(e) => update('meta_description', e.target.value)}
            rows={2}
            className={inputClass}
            placeholder="SEO description (150–160 chars)"
          />
        </div>
      </div>

      {/* Actions */}
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={save}
            disabled={saving}
            className="inline-flex items-center justify-center rounded-md bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1e2d4a] transition-colors disabled:opacity-50"
          >
            {saving ? 'Saving…' : isNew ? 'Create Article' : 'Save Changes'}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="text-sm text-[#64748B] hover:text-[#0F172A] transition-colors"
          >
            Cancel
          </button>
        </div>
        {!isNew && (
          <button
            type="button"
            onClick={deleteArticle}
            disabled={deleting}
            className="text-sm text-red-600 hover:text-red-700 transition-colors"
          >
            {deleting ? 'Deleting…' : 'Delete article'}
          </button>
        )}
      </div>
    </div>
  )
}
