export const dynamic = 'force-dynamic'

import { isAdminAuthenticated } from '@/lib/admin-auth'
import { AdminLoginForm } from '@/components/admin-login-form'
import Link from 'next/link'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const authenticated = await isAdminAuthenticated()

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <div className="mb-8 text-center">
            <Link href="/" className="font-[family-name:var(--font-inter-tight)] font-bold text-[#0F172A] text-xl tracking-tight">
              SPAPI<span className="text-[#D4AF37]">Audit</span>
            </Link>
            <p className="mt-2 text-sm text-[#64748B]">Admin access</p>
          </div>
          <AdminLoginForm />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <header className="bg-white border-b border-[#CBD5E1] px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-[family-name:var(--font-inter-tight)] font-bold text-[#0F172A] text-base tracking-tight">
            SPAPI<span className="text-[#D4AF37]">Audit</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link href="/admin/leads" className="text-sm font-medium text-[#64748B] hover:text-[#0F172A] transition-colors">
              Leads
            </Link>
            <Link href="/admin/articles" className="text-sm font-medium text-[#64748B] hover:text-[#0F172A] transition-colors">
              Articles
            </Link>
          </nav>
        </div>
        <AdminLogoutButton />
      </header>
      <main className="max-w-[1200px] mx-auto px-6 py-8">{children}</main>
    </div>
  )
}

function AdminLogoutButton() {
  return (
    <form
      action={async () => {
        'use server'
        const { cookies } = await import('next/headers')
        const jar = await cookies()
        jar.set('admin_token', '', { maxAge: 0, path: '/' })
      }}
    >
      <button type="submit" className="text-sm text-[#64748B] hover:text-[#0F172A] transition-colors">
        Sign out
      </button>
    </form>
  )
}
