'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { submitContactLead } from '@/actions/leads'

const schema = z.object({
  name: z.string().min(1, 'Please enter your name.'),
  company: z.string().min(1, 'Please enter your company name.'),
  role: z.string().optional(),
  email: z.string().email('Please enter a valid email address.'),
  website: z.string().optional(),
  current_situation: z.string().optional(),
  message: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

interface ContactFormProps {
  sourcePage?: string
}

export function ContactForm({ sourcePage = '/contact' }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit(data: FormValues) {
    setError(null)
    const result = await submitContactLead({ ...data, source_page: sourcePage })
    if (result.success) {
      setSubmitted(true)
    } else {
      setError(result.error ?? 'Something went wrong. Please try again.')
    }
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-10 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0F172A] mb-4">
          <svg className="w-6 h-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-[family-name:var(--font-inter-tight)] font-semibold text-[#0F172A] text-xl mb-2">
          Message received
        </h3>
        <p className="text-[#64748B]">
          Thank you for getting in touch. We will be back in contact shortly.
        </p>
      </div>
    )
  }

  const inputClass =
    'w-full rounded-md border border-[#CBD5E1] px-3 py-2.5 text-sm text-[#0F172A] placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition'

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#0F172A] mb-1">Name *</label>
          <input {...register('name')} type="text" placeholder="Your name" className={inputClass} />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-[#0F172A] mb-1">Company *</label>
          <input {...register('company')} type="text" placeholder="Company name" className={inputClass} />
          {errors.company && <p className="mt-1 text-xs text-red-600">{errors.company.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#0F172A] mb-1">Role</label>
          <input {...register('role')} type="text" placeholder="e.g. CTO, Head of Engineering" className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#0F172A] mb-1">Email *</label>
          <input {...register('email')} type="email" placeholder="Work email" className={inputClass} />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#0F172A] mb-1">Website</label>
        <input {...register('website')} type="url" placeholder="https://yourcompany.com" className={inputClass} />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#0F172A] mb-1">Current situation</label>
        <input
          {...register('current_situation')}
          type="text"
          placeholder="e.g. Assessment scheduled in 3 months, already received adverse finding…"
          className={inputClass}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#0F172A] mb-1">Message</label>
        <textarea
          {...register('message')}
          rows={4}
          placeholder="Tell us more about what you're looking for…"
          className={inputClass}
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center rounded-md bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1e2d4a] transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      >
        {isSubmitting ? 'Sending…' : 'Send Message'}
      </button>

      <p className="text-xs text-[#64748B] text-center">
        We typically respond within one business day.
      </p>
    </form>
  )
}
