'use server'

import { createServiceClient } from '@/lib/supabase/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

interface LeadData {
  name?: string
  company?: string
  role?: string
  email: string
  website?: string
  current_situation?: string
  message?: string
  source_page?: string
}

async function notifyOwner(lead: LeadData & { lead_type: string }) {
  const notifyEmail = process.env.LEAD_NOTIFICATION_EMAIL
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'noreply@spapiaudit.co.uk'
  if (!notifyEmail || !process.env.RESEND_API_KEY) return

  await resend.emails.send({
    from: fromEmail,
    to: notifyEmail,
    subject: `New ${lead.lead_type} lead — ${lead.name || lead.email}`,
    html: `
      <h2>New lead: ${lead.lead_type}</h2>
      <p><strong>Name:</strong> ${lead.name || '—'}</p>
      <p><strong>Email:</strong> ${lead.email}</p>
      <p><strong>Company:</strong> ${lead.company || '—'}</p>
      <p><strong>Role:</strong> ${lead.role || '—'}</p>
      <p><strong>Website:</strong> ${lead.website || '—'}</p>
      <p><strong>Current situation:</strong> ${lead.current_situation || '—'}</p>
      <p><strong>Message:</strong> ${lead.message || '—'}</p>
      <p><strong>Source page:</strong> ${lead.source_page || '—'}</p>
    `,
  })
}

export async function submitContactLead(data: LeadData): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = createServiceClient()
    const { error } = await supabase.from('leads').insert({
      ...data,
      lead_type: 'contact',
      status: 'new',
    })
    if (error) throw error
    await notifyOwner({ ...data, lead_type: 'contact' })
    return { success: true }
  } catch (err) {
    console.error('submitContactLead error:', err)
    return { success: false, error: 'Failed to submit. Please try again or email us directly.' }
  }
}

export async function submitChecklistLead(
  data: { email: string; name?: string; company?: string; source_page?: string }
): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = createServiceClient()
    const { error } = await supabase.from('leads').insert({
      email: data.email,
      name: data.name || null,
      company: data.company || null,
      source_page: data.source_page || '/',
      lead_type: 'checklist',
      status: 'new',
    })
    if (error) throw error

    // Send checklist PDF to the visitor
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'noreply@spapiaudit.co.uk'
    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: fromEmail,
        to: data.email,
        subject: 'Your SP-API Audit Readiness Checklist',
        html: `
          <p>Hello${data.name ? ` ${data.name}` : ''},</p>
          <p>Thank you for your interest in SP-API audit readiness.</p>
          <p>
            You can download the checklist here:
            <a href="https://spapiaudit.co.uk/the-sp-api-audit-readiness-checklist.pdf">
              SP-API Audit Readiness Checklist (PDF)
            </a>
          </p>
          <p>If you'd like to discuss your readiness in more detail, feel free to
            <a href="https://cal.eu/solomon-drury-ptqfyt/sp-api-audit-consultation">book a consultation</a>.
          </p>
          <p>Best regards,<br/>SPAPI Audit</p>
        `,
      })
    }

    await notifyOwner({ email: data.email, name: data.name, company: data.company, source_page: data.source_page, lead_type: 'checklist' })
    return { success: true }
  } catch (err) {
    console.error('submitChecklistLead error:', err)
    return { success: false, error: 'Failed to submit. Please try again.' }
  }
}

export async function submitConsultationLead(data: LeadData): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = createServiceClient()
    const { error } = await supabase.from('leads').insert({
      ...data,
      lead_type: 'consultation',
      status: 'new',
    })
    if (error) throw error
    await notifyOwner({ ...data, lead_type: 'consultation' })
    return { success: true }
  } catch (err) {
    console.error('submitConsultationLead error:', err)
    return { success: false, error: 'Failed to submit. Please try again.' }
  }
}
