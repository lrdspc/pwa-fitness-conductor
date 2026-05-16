import { createBrowserClient } from '@supabase/ssr';

export type Profile = {
  id: string;
  updated_at: string | null;
  full_name: string | null;
  role: 'trainer' | 'student' | null;
};

/**
 * Creates a Supabase browser client.
 * @return {ReturnType<typeof createBrowserClient>} The initialized Supabase client.
 * @throws {Error} If environment variables are missing.
 */
export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error('Supabase environment variables are missing.');
  }

  return createBrowserClient(url, key);
}
