import { createClient } from '@/lib/supabase-server';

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
      {workouts?.map(workout => (
        <div key={workout.id} className="card">
          <h2>{workout.title}</h2>
          <p>{workout.description}</p>
          <ul>
            {workout.workout_exercises.map((ex: any) => (
              <li key={ex.id}>{ex.exercises.name} - {ex.sets} sets of {ex.reps}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
