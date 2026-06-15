import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Anon client — safe for browser use. Only reads published articles (enforced by RLS).
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
