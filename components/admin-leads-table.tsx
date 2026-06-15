'use client'

import { useState } from 'react'
import type { Lead, LeadStatus } from '@/lib/types'

interface LeadsTableProps {
  leads: Lead[]
}

const STATUS_COLOURS: Record<LeadStatus, string> = {
  new: 'bg-blue-50 text-blue-700 border-blue-200',
  contacted: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  qualified: 'bg-green-50 text-green-700 border-green-200',
  closed: 'bg-gray-50 text-gray-600 border-gray-200',
}

function LeadRow({ lead }: { lead: Lead }) {
  const [status, setStatus] = useState<LeadStatus>(lead.status)
  const [notes, setNotes] = useState(lead.notes ?? '')
  const [saving, setSaving] = useState(false)

  async function updateLead(newStatus: LeadStatus, newNotes: string) {
    setSaving(true)
    await fetch(`/api/admin/leads/${lead.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus, notes: newNotes }),
    })
    setSaving(false)
  }

  return (
    <tr className="border-b border-[#CBD5E1] hover:bg-[#F8FAFC] transition-colors">
      <td className="py-3 px-4 text-sm text-[#0F172A] font-medium whitespace-nowrap">
        {lead.name || '—'}
      </td>
      <td className="py-3 px-4 text-sm text-[#64748B] whitespace-nowrap">
        {lead.company || '—'}
      </td>
      <td className="py-3 px-4 text-sm text-[#64748B]">
        <a href={`mailto:${lead.email}`} className="hover:text-[#D4AF37] transition-colors">
          {lead.email}
        </a>
      </td>
      <td className="py-3 px-4">
        <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${STATUS_COLOURS[status]}`}>
          {lead.lead_type}
        </span>
      </td>
      <td className="py-3 px-4">
        <select
          value={status}
          onChange={(e) => {
            const v = e.target.value as LeadStatus
            setStatus(v)
            updateLead(v, notes)
          }}
          className="text-xs rounded border border-[#CBD5E1] px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
        >
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="qualified">Qualified</option>
          <option value="closed">Closed</option>
        </select>
      </td>
      <td className="py-3 px-4">
        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          onBlur={() => updateLead(status, notes)}
          placeholder="Add notes…"
          className="text-xs w-full rounded border border-[#CBD5E1] px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-[#D4AF37] min-w-[140px]"
        />
      </td>
      <td className="py-3 px-4 text-xs text-[#64748B] whitespace-nowrap">
        {lead.source_page || '—'}
      </td>
      <td className="py-3 px-4 text-xs text-[#64748B] whitespace-nowrap">
        {new Date(lead.created_at).toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })}
        {saving && <span className="ml-1 text-[#D4AF37]">•</span>}
      </td>
    </tr>
  )
}

export function LeadsTable({ leads }: LeadsTableProps) {
  if (leads.length === 0) {
    return (
      <div className="rounded-xl border border-[#CBD5E1] bg-white p-12 text-center">
        <p className="text-[#64748B] text-sm">No leads yet.</p>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-[#CBD5E1] bg-white overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#F8FAFC] border-b border-[#CBD5E1]">
            <tr>
              {['Name', 'Company', 'Email', 'Type', 'Status', 'Notes', 'Source', 'Date'].map((h) => (
                <th key={h} className="py-3 px-4 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wider whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <LeadRow key={lead.id} lead={lead} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
