import { createServerClient } from '@/lib/supabase/supabase-server';
import { BrutalistCard } from '@/components/ui/BrutalistCard';
import { BrutalistButton } from '@/components/ui/BrutalistButton';
import Link from 'next/link';
import { NotificationPrompt } from '@/components/ui/NotificationPrompt';

export default async function StudentDashboard() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  // ⚡ Bolt Performance Optimization:
  // Batching independent Supabase queries using Promise.all to reduce Time to First Byte (TTFB).
  // This reduces network roundtrips from 3 sequential requests to 1 concurrent batch.
  // Note: .select() returns { data, error } and does not throw by default, making Promise.all safe.
  const [
    { data: profile },
    { data: workouts },
    { data: assessment }
  ] = await Promise.all([
    supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single(),
    supabase
      .from('workouts')
      .select('*')
      .eq('student_id', user.id)
      .order('created_at', { ascending: false }),
    supabase
      .from('assessments')
      .select('*')
      .eq('student_id', user.id)
      .single()
  ]);

  return (
    <div className="brutalist-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ margin: 0 }}>OLÁ, {profile?.full_name?.toUpperCase() || 'ALUNO'}!</h1>
        <div style={{ background: '#FF4500', color: '#fff', border: '3px solid #000', padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.5rem' }}>🔥</span>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: 'bold', lineHeight: 1 }}>{profile?.current_streak || 0}</span>
            <span style={{ fontSize: '0.6rem', fontWeight: 'bold', textTransform: 'uppercase' }}>Dias Seguidos</span>
          </div>
        </div>
      </div>
      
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
          </div>
        </BrutalistCard>
      </div>
    </div>
  );
}
