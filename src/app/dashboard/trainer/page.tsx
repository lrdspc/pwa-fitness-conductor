import { createClient } from '@/lib/supabase/supabase-server';
import WorkoutBuilder from './WorkoutBuilder';

export default async function TrainerDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Fetch trainer's students (only those assigned to this trainer)
  const { data: students } = await supabase
    .from('profiles')
    .select('*')
    .eq('role', 'student')
    .eq('trainer_id', user!.id);

  // Fetch available exercises
  const { data: exercises } = await supabase
    .from('exercises')
    .select('*');

  return (
    <div className="brutalist-container">
      <h1>Dashboard do Treinador</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <section className="brutalist-card">
          <h2>Seus Alunos</h2>
          {students && students.length > 0 ? (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {students.map(student => (
                <li key={student.id} style={{ marginBottom: '1rem', border: '3px solid black', padding: '1rem', backgroundColor: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong>{student.full_name || 'Sem nome'}</strong>
                  <a href={`/dashboard/trainer/student/${student.id}`} className="brutalist-button secondary" style={{ textDecoration: 'none', fontSize: '0.8rem' }}>
                    Avaliações & Progresso
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p>Você ainda não tem alunos vinculados.</p>
          )}
        </section>

        <section className="brutalist-card">
          <h2>Novo Treino</h2>
          <WorkoutBuilder 
            students={students || []} 
            exercises={exercises || []} 
            trainerId={user!.id} 
          />
        </section>
      </div>
    </div>
  );
}

