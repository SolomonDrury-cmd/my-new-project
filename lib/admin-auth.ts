import { createHmac } from 'crypto'
import { cookies } from 'next/headers'

function makeToken(password: string): string {
  return createHmac('sha256', password).update('admin_session').digest('hex')
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const adminPassword = process.env.ADMIN_PASSWORD
  if (!adminPassword) return false
  const jar = await cookies()
  const token = jar.get('admin_token')?.value
  if (!token) return false
  return token === makeToken(adminPassword)
}
