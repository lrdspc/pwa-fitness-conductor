import { createClient } from '@/lib/supabase-server';
import Link from 'next/link';

export default async function StudentWorkoutPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: workouts } = await supabase
    .from('workouts')
    .select('*, workout_exercises(*, exercises(name))')
    .eq('student_id', user?.id)
    .order('created_at', { ascending: false });

  return (
    <div className="brutalist-container">
      <h1>My Workouts</h1>
      {workouts?.length === 0 && <p>No workouts assigned yet.</p>}
      
      {workouts?.map(workout => (
        <div key={workout.id} className="card">
          <h2>{workout.title}</h2>
          <p>{workout.description}</p>
          <ul style={{ marginBottom: '1.5rem' }}>
            {workout.workout_exercises.map((ex: any) => (
              <li key={ex.id}><strong>{ex.exercises.name}</strong> - {ex.sets} sets of {ex.reps}</li>
            ))}
          </ul>
          <Link href={`/dashboard/student/${workout.id}`}>
            <button className="brutalist-button primary">Start Workout</button>
          </Link>
        </div>
      ))}
    </div>
  );
}
