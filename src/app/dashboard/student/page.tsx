import { createServerClient } from '@/lib/supabase/supabase-server';
import { BrutalistCard } from '@/components/ui/BrutalistCard';
import { BrutalistButton } from '@/components/ui/BrutalistButton';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { NotificationPrompt } from '@/components/ui/NotificationPrompt';

export default async function StudentDashboard() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/login');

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
    <div className="brutalist-container">
      <h1 style={{ marginBottom: '2rem' }}>OLÁ, {profile?.full_name?.toUpperCase() || 'ALUNO'}!</h1>
      
      <NotificationPrompt />

      <div className="dashboard-grid">
        <BrutalistCard>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.25rem' }}>MEU PERFIL</h2>
          {assessment ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <p><strong>OBJETIVO:</strong> {assessment.objective}</p>
              <p><strong>NÍVEL:</strong> {assessment.experience_level}</p>
              <p><strong>PESO/ALTURA:</strong> {assessment.weight}KG / {assessment.height}CM</p>
            </div>
          ) : (
            <p>Nenhuma anamnese registrada ainda.</p>
          )}
        </BrutalistCard>

        <section style={{ gridColumn: '1 / -1' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', background: '#000', color: '#fff', display: 'inline-block', padding: '0.25rem 0.75rem' }}>PRÓXIMOS TREINOS</h2>
          <div className="dashboard-grid">
            {workouts?.length === 0 ? (
              <p>Você ainda não tem treinos atribuídos.</p>
            ) : (
              workouts?.map((workout) => (
                <BrutalistCard key={workout.id}>
                  <h3 style={{ fontSize: '1.8rem', margin: '0 0 1rem 0' }}>{workout.title}</h3>
                  {workout.description && <p style={{ marginBottom: '1.5rem', opacity: 0.8 }}>{workout.description}</p>}
                  <Link href={`/dashboard/student/${workout.id}`}>
                    <BrutalistButton variant="accent" style={{ width: '100%' }}>INICIAR TREINO</BrutalistButton>
                  </Link>
                </BrutalistCard>
              ))
            )}
          </div>
        </section>

        <BrutalistCard style={{ gridColumn: '1 / -1' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>SUPORTE & EVOLUÇÃO</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <Link href="/dashboard/student/chat">
              <BrutalistButton variant="secondary" style={{ width: '100%' }}>CONVERSAR COM TREINADOR</BrutalistButton>
            </Link>
            <Link href="/dashboard/student/assessments">
              <BrutalistButton variant="secondary" style={{ width: '100%' }}>MINHAS AVALIAÇÕES</BrutalistButton>
            </Link>
            <Link href="/dashboard/student/history">
              <BrutalistButton variant="secondary" style={{ width: '100%' }}>HISTÓRICO DE TREINOS</BrutalistButton>
            </Link>
            <Link href="/dashboard/student/photos">
              <BrutalistButton variant="secondary" style={{ width: '100%' }}>FOTOS DE EVOLUÇÃO</BrutalistButton>
            </Link>
          </div>
        </BrutalistCard>
      </div>
    </div>
  );
}
