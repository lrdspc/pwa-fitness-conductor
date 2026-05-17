import { createServerClient } from '@/lib/supabase/supabase-server';
import { getStudentSessions } from '@/app/actions/session-actions';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function StudentHistoryPage() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const sessions = await getStudentSessions(user.id);

  const statusLabels: Record<string, string> = {
    started: 'EM ANDAMENTO',
    paused: 'PAUSADO',
    completed: 'CONCLUÍDO',
    abandoned: 'ABANDONADO',
  };

  const statusColors: Record<string, string> = {
    started: '#39FF14',
    paused: '#FFD700',
    completed: '#00BFFF',
    abandoned: '#FF4444',
  };

  return (
    <div className="brutalist-container">
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>HISTÓRICO DE TREINOS</h1>

      {sessions && sessions.length > 0 ? (
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {sessions.map((session) => (
            <div key={session.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{session.workouts?.title || 'Treino'}</h3>
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: '#666' }}>
                    {new Date(session.started_at).toLocaleDateString('pt-BR', {
                      weekday: 'long',
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
                <span style={{
                  background: statusColors[session.status] || '#fff',
                  color: session.status === 'completed' ? '#000' : '#000',
                  padding: '0.25rem 0.75rem',
                  fontWeight: 'bold',
                  fontSize: '0.75rem',
                  border: '2px solid #000',
                }}>
                  {statusLabels[session.status] || session.status}
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <div style={{ color: '#39FF14', fontSize: '0.75rem' }}>SÉRIES</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: '900' }}>{session.total_sets_completed}</div>
                </div>
                <div>
                  <div style={{ color: '#39FF14', fontSize: '0.75rem' }}>VOLUME</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: '900' }}>{Math.round(session.total_volume)}KG</div>
                </div>
                {session.completed_at && (
                  <div>
                    <div style={{ color: '#39FF14', fontSize: '0.75rem' }}>DURAÇÃO</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '900' }}>
                      {Math.round((new Date(session.completed_at).getTime() - new Date(session.started_at).getTime()) / 60000)}min
                    </div>
                  </div>
                )}
              </div>

              <Link href={`/dashboard/student/${session.workout_id}`} style={{
                display: 'block',
                textAlign: 'center',
                padding: '0.5rem',
                background: '#000',
                color: '#fff',
                textDecoration: 'none',
                fontWeight: 'bold',
                fontSize: '0.875rem',
                border: '2px solid #000',
              }}>
                VER DETALHES
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="card">
          <p>Nenhum treino realizado ainda. Vá ao dashboard para iniciar seu primeiro treino!</p>
        </div>
      )}
    </div>
  );
}
