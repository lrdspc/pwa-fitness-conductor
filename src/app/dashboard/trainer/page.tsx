import { createClient } from '@/lib/supabase/supabase-server';
import WorkoutBuilder from './WorkoutBuilder';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function TrainerDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  // Fetch trainer's students (only those assigned to this trainer)
  const { data: students } = await supabase
    .from('profiles')
    .select('*')
    .eq('role', 'student')
    .eq('trainer_id', user.id);

  // Fetch available exercises
  const { data: exercises } = await supabase
    .from('exercises')
    .select('*');

  // Fetch latest workout logs for each student
  const { data: latestLogs } = await supabase
    .from('workout_logs')
    .select('student_id, timestamp')
    .in('student_id', students?.map(s => s.id) || [])
    .order('timestamp', { ascending: false });

  // Group by student and get the latest
  const lastWorkoutByStudent: Record<string, string> = {};
  if (latestLogs) {
    latestLogs.forEach(log => {
      if (!lastWorkoutByStudent[log.student_id]) {
        lastWorkoutByStudent[log.student_id] = log.timestamp;
      }
    });
  }

  const now = new Date().getTime();
  
  const enrichedStudents = students?.map(student => {
    const lastWorkoutStr = lastWorkoutByStudent[student.id];
    let daysSinceLast = -1;
    let isAtRisk = false;
    
    if (lastWorkoutStr) {
      const lastWorkoutDate = new Date(lastWorkoutStr).getTime();
      daysSinceLast = Math.floor((now - lastWorkoutDate) / (1000 * 60 * 60 * 24));
      isAtRisk = daysSinceLast >= 7;
    } else {
      isAtRisk = true; // Never trained
    }
    
    return { ...student, lastWorkoutStr, daysSinceLast, isAtRisk };
  }).sort((a, b) => {
    if (a.isAtRisk && !b.isAtRisk) return -1;
    if (!a.isAtRisk && b.isAtRisk) return 1;
    return 0;
  }) || [];

  return (
    <div className="brutalist-container">
      <h1 style={{ marginBottom: '2rem' }}>DASHBOARD DO TREINADOR</h1>
      
      <div className="dashboard-grid">
        <section className="card">
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>SEUS ALUNOS</h2>
          {enrichedStudents && enrichedStudents.length > 0 ? (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {enrichedStudents.map(student => (
                <li key={student.id} style={{ 
                  marginBottom: '1rem', 
                  border: '3px solid black', 
                  padding: '1rem', 
                  backgroundColor: student.isAtRisk ? '#FFE5E5' : 'white', 
                  display: 'flex', 
                  flexDirection: 'column',
                  gap: '0.5rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong>{student.full_name || 'SEM NOME'}</strong>
                    {student.isAtRisk && (
                      <span className="badge" style={{ backgroundColor: 'red', color: 'white' }}>EM RISCO</span>
                    )}
                  </div>
                  
                  <div style={{ fontSize: '0.875rem', opacity: 0.8, marginBottom: '0.5rem' }}>
                    {student.daysSinceLast === -1 
                      ? 'Nenhum treino registrado' 
                      : `Último treino há ${student.daysSinceLast} dias`}
                  </div>

                  <Link href={`/dashboard/trainer/student/${student.id}`} className="brutalist-button secondary" style={{ textDecoration: 'none', fontSize: '0.8rem', padding: '0.5rem', minHeight: 'auto', width: '100%' }}>
                    AVALIAÇÕES & PROGRESSO
                  </Link>
                  <Link href={`/dashboard/trainer/student/${student.id}/logs`} className="brutalist-button secondary" style={{ textDecoration: 'none', fontSize: '0.8rem', padding: '0.5rem', minHeight: 'auto', width: '100%' }}>
                    LOGS DE TREINO
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>Você ainda não tem alunos vinculados.</p>
          )}
        </section>

        <section className="card">
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>NOVO TREINO</h2>
          <WorkoutBuilder
            students={students || []}
            exercises={exercises || []}
            trainerId={user.id}
          />
        </section>
      </div>
    </div>
  );
}

