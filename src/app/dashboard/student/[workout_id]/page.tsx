import { createClient } from '@/lib/supabase-server';
import WorkoutPlayer from './WorkoutPlayer';
import { notFound } from 'next/navigation';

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
  workout.workout_exercises.sort((a: any, b: any) => a.order_index - b.order_index);

  return (
    <div className="brutalist-container">
      <h1>{workout.title}</h1>
      <p>{workout.description}</p>
      
      <WorkoutPlayer workoutId={workout.id} exercises={workout.workout_exercises} />
    </div>
  );
}
