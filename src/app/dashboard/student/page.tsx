import { createServerClient } from '@/lib/supabase/supabase-server';
import { BrutalistCard } from '@/components/ui/BrutalistCard';
import { BrutalistButton } from '@/components/ui/BrutalistButton';
import Link from 'next/link';
import { NotificationPrompt } from '@/components/ui/NotificationPrompt';

export default async function StudentDashboard() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  const { data: workouts } = await supabase
    .from('workouts')
    .select('*')
    .eq('student_id', user.id)
    .order('created_at', { ascending: false });

  const { data: assessment } = await supabase
    .from('assessments')
    .select('*')
    .eq('student_id', user.id)
    .single();

  return (
    <div style={{ padding: '1rem' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>OLÁ, {profile?.full_name?.toUpperCase() || 'ALUNO'}!</h1>
      
      <NotificationPrompt />

      <div className="dashboard-grid" style={{ display: 'grid', gap: '1.5rem', marginBottom: '3rem' }}>
        <BrutalistCard>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Seu Perfil & Objetivos</h2>
          {assessment ? (
            <div>
              <p><strong>Objetivo:</strong> {assessment.objective}</p>
              <p><strong>Nível:</strong> {assessment.experience_level}</p>
              <p><strong>Peso/Altura:</strong> {assessment.weight}kg / {assessment.height}cm</p>
            </div>
          ) : (
            <p>Nenhuma anamnese registrada ainda.</p>
          )}
        </BrutalistCard>

        <section>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', background: '#000', color: '#fff', display: 'inline-block', padding: '0 0.5rem' }}>MEUS TREINOS</h2>
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {workouts?.length === 0 ? (
              <p>Você ainda não tem treinos atribuídos.</p>
            ) : (
              workouts?.map((workout) => (
                <BrutalistCard key={workout.id}>
                  <h3 style={{ fontSize: '1.8rem', margin: '0 0 0.5rem 0' }}>{workout.title}</h3>
                  {workout.description && <p style={{ marginBottom: '1.5rem' }}>{workout.description}</p>}
                  <Link href={`/dashboard/student/${workout.id}`}>
                    <BrutalistButton style={{ width: '100%' }}>INICIAR TREINO</BrutalistButton>
                  </Link>
                </BrutalistCard>
              ))
            )}
          </div>
        </section>
      </div>

      <section>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', background: '#000', color: '#fff', display: 'inline-block', padding: '0 0.5rem' }}>SUPORTE & EVOLUÇÃO</h2>
        <div style={{ display: 'grid', gap: '1rem' }}>
          <Link href="/dashboard/student/chat">
            <BrutalistButton style={{ width: '100%' }}>CONVERSAR COM MEU TREINADOR</BrutalistButton>
          </Link>
          <Link href="/dashboard/student/assessments">
            <BrutalistButton variant="secondary" style={{ width: '100%' }}>VER MINHAS AVALIAÇÕES</BrutalistButton>
          </Link>
        </div>
      </section>
    </div>
  );
}
