'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { submitChecklistLead } from '@/actions/leads'

const schema = z.object({
  email: z.string().email('Please enter a valid email address.'),
  name: z.string().optional(),
  company: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

interface ChecklistGateProps {
  sourcePage?: string
}

export function ChecklistGate({ sourcePage = '/' }: ChecklistGateProps) {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit(data: FormValues) {
    setError(null)
    const result = await submitChecklistLead({ ...data, source_page: sourcePage })
    if (result.success) {
      setSubmitted(true)
    } else {
      setError(result.error ?? 'Something went wrong. Please try again.')
    }
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-8 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0F172A] mb-4">
          <svg className="w-6 h-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-[family-name:var(--font-inter-tight)] font-semibold text-[#0F172A] text-lg mb-2">
          Checklist on its way
        </h3>
        <p className="text-[#64748B] text-sm mb-4">
          We&apos;ve emailed the SP-API Audit Readiness Checklist to you. Check your inbox.
        </p>
        <a
          href="/the-sp-api-audit-readiness-checklist.pdf"
          download
          className="text-sm text-[#D4AF37] font-medium hover:underline"
        >
          Or download it directly →
        </a>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-[#CBD5E1] bg-white p-6">
      <h3 className="font-[family-name:var(--font-inter-tight)] font-semibold text-[#0F172A] text-lg mb-1">
        Download the SP-API Audit Readiness Checklist
      </h3>
      <p className="text-sm text-[#64748B] mb-5">
        A practical checklist of the controls, documentation and governance requirements Amazon typically reviews.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <div>
          <input
            {...register('name')}
            type="text"
            placeholder="Your name (optional)"
            className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
          />
        </div>
        <div>
          <input
            {...register('company')}
            type="text"
            placeholder="Company (optional)"
            className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
          />
        </div>
        <div>
          <input
            {...register('email')}
            type="email"
            placeholder="Work email *"
            className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>
        {error && <p className="text-xs text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-md bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1e2d4a] transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          {isSubmitting ? 'Sending…' : 'Send me the checklist'}
        </button>
        <p className="text-xs text-[#64748B] text-center">No spam. Unsubscribe at any time.</p>
      </form>
    </div>
  )
}
