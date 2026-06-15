export const dynamic = 'force-dynamic'

import { createServiceClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ArticleEditor } from '@/components/article-editor'
import type { Article } from '@/lib/types'

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditArticlePage({ params }: Props) {
  const { id } = await params
  const supabase = createServiceClient()
  const { data, error } = await supabase.from('articles').select('*').eq('id', id).single()
  if (error || !data) notFound()

  return (
    <div>
      <h1 className="font-[family-name:var(--font-inter-tight)] font-bold text-2xl text-[#0F172A] mb-6">
        Edit Article
      </h1>
      <ArticleEditor article={data as Article} />
    </div>
  )
}
