import { redirect } from 'next/navigation';
import { createServerClient } from '@/lib/supabase/supabase-server';

export default async function DashboardPage() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (!profile) {
    redirect('/onboarding');
  }

  if (profile.role === 'trainer') {
    redirect('/dashboard/trainer');
  } else {
    redirect('/dashboard/student');
  }
}
