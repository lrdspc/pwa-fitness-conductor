import { expect, test } from 'vitest'
import { createClient } from '@supabase/supabase-js'

test('Supabase environment variables are defined', () => {
  expect(process.env.NEXT_PUBLIC_SUPABASE_URL).toBeDefined()
  expect(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY).toBeDefined()
})

test('Supabase client can be initialized', () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  const supabase = createClient(supabaseUrl, supabaseKey)
  expect(supabase).toBeDefined()
})
