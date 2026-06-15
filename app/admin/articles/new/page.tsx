import { ArticleEditor } from '@/components/article-editor'

export default function NewArticlePage() {
  return (
    <div>
      <h1 className="font-[family-name:var(--font-inter-tight)] font-bold text-2xl text-[#0F172A] mb-6">
        New Article
      </h1>
      <ArticleEditor isNew />
    </div>
  )
}
