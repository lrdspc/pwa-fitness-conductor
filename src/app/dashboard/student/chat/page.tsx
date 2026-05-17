import { createServerClient } from '@/lib/supabase/supabase-server';
import { ChatWindow } from '@/components/ui/ChatWindow';
import { redirect } from 'next/navigation';

export default async function StudentChatPage() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  // Get student profile to find trainer_id
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, trainer_id')
    .eq('id', user.id)
    .single();

  if (!profile || !profile.trainer_id) {
    return <div className="card">Você ainda não possui um treinador vinculado.</div>;
  }

  // Get trainer name
  const { data: trainer } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', profile.trainer_id)
    .single();

  return (
    <div className="brutalist-container">
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>SUPORTE DIRETO</h1>
      <ChatWindow 
        currentUserId={user.id} 
        otherUserId={profile.trainer_id} 
        otherUserName={trainer?.full_name || 'Treinador'} 
      />
    </div>
  );
}
