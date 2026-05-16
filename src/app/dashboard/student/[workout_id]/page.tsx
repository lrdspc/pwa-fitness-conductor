import { createClient } from '@/lib/supabase/supabase-server';
import WorkoutPlayer from './WorkoutPlayer';
import { notFound } from 'next/navigation';
import { ExerciseEntry } from '@/lib/types';

export default async function WorkoutExecutionPage({ params }: { params: Promise<{ workout_id: string }> }) {
  const { workout_id } = await params;
  const supabase = await createClient();
  
  // Fetch workout and its exercises
  const { data: workout, error } = await supabase
    .from('workouts')
    .select('*, workout_exercises(*, exercises(*))')
    .eq('id', workout_id)
    .single();

  if (error || !workout) {
    notFound();
  }

  // Sort exercises by order_index
  const sortedExercises = (workout.workout_exercises as ExerciseEntry[]).sort(
    (a, b) => a.order_index - b.order_index
  );

  return (
    <div className="brutalist-container">
      <h1>{workout.title}</h1>
      <p>{workout.description}</p>
      
      <WorkoutPlayer workoutId={workout.id} exercises={sortedExercises} />
    </div>
  );
}
