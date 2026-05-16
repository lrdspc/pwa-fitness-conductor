import { createBrowserClient } from '@supabase/ssr';

export type Profile = {
  id: string;
  updated_at: string | null;
  full_name: string | null;
  role: 'trainer' | 'student' | null;
};

/**
 * Creates a Supabase browser client.
 * @return The initialized Supabase client.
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

/**
 * Retrieves the profile of the currently authenticated user.
 * @return The user's profile or null if not found or not authenticated.
 */
export async function getUserProfile(): Promise<Profile | null> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (error) {
    console.error('Error fetching profile:', error);
    return null;
  }

  return data as Profile;
}
