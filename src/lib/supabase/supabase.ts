import { createBrowserClient } from '@supabase/ssr';
import { Profile } from '../types';

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error('Supabase environment variables are missing.');
  }

  return createBrowserClient(url, key);
}

export async function getUserProfile(user?: { id: string }): Promise<Profile | null> {
  const supabase = createClient();

  let userId = user?.id;

  if (!userId) {
    const { data: { session } } = await supabase.auth.getSession();
    userId = session?.user?.id;
  }

  if (!userId) {
    return null;
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('getUserProfile error:', error.message);
    return null;
  }

  return data as Profile;
}
