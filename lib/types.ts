export type LeadType = 'contact' | 'consultation' | 'checklist'
export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'closed'
export type ArticleStatus = 'draft' | 'published'

export interface Lead {
  id: string
  name: string | null
  company: string | null
  role: string | null
  email: string
  website: string | null
  current_situation: string | null
  message: string | null
  source_page: string | null
  lead_type: LeadType
  status: LeadStatus
  notes: string | null
  created_at: string
}

export interface Article {
  id: string
  title: string
  slug: string
  excerpt: string | null
  body: string
  category: string | null
  meta_title: string | null
  meta_description: string | null
  status: ArticleStatus
  published_at: string | null
  created_at: string
  updated_at: string
}
