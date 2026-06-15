/**
 * Seed script — inserts the eight SP-API resources articles into Supabase.
 *
 * Usage:
 *   npx tsx migrations/002_seed_articles.ts
 *
 * Requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local.
 */

import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'
import { seedArticles } from './seed-articles'

config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !serviceRoleKey) {
  console.error('Error: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set in .env.local')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false },
})

async function seed() {
  console.log(`Seeding ${seedArticles.length} articles…`)

  for (const article of seedArticles) {
    const { data, error } = await supabase
      .from('articles')
      .upsert(
        {
          ...article,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'slug' }
      )
      .select('title')
      .single()

    if (error) {
      console.error(`  ✗ Failed: ${article.title}`, error.message)
    } else {
      console.log(`  ✓ Seeded: ${data?.title}`)
    }
  }

  console.log('Done.')
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
