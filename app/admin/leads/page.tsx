export const dynamic = 'force-dynamic'

import { createServiceClient } from '@/lib/supabase/server'
import type { Lead } from '@/lib/types'
import { LeadsTable } from '@/components/admin-leads-table'

async function getLeads(): Promise<Lead[]> {
  const supabase = createServiceClient()
  const { data } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false })
  return data ?? []
}

export default async function AdminLeadsPage() {
  const leads = await getLeads()

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-inter-tight)] font-bold text-2xl text-[#0F172A]">Leads</h1>
          <p className="text-sm text-[#64748B] mt-0.5">{leads.length} total</p>
        </div>
        <a
          href="/api/admin/leads/export"
          className="inline-flex items-center gap-2 rounded-md border border-[#CBD5E1] px-4 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
          </svg>
          Export CSV
        </a>
      </div>
      <LeadsTable leads={leads} />
    </div>
  )
}
