import { createClient } from '@/lib/supabase-server';
import WorkoutBuilder from './WorkoutBuilder';

export default async function TrainerDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Fetch trainer's students
  const { data: students } = await supabase
    .from('profiles')
    .select('*')
    .eq('role', 'student');

  // Fetch available exercises
  const { data: exercises } = await supabase
    .from('exercises')
    .select('*');

  return (
    <div className="brutalist-container">
      <h1>Workout Builder</h1>
      <p>Create a new training session.</p>
      
      <WorkoutBuilder 
        students={students || []} 
        exercises={exercises || []} 
        trainerId={user!.id} 
      />
    </div>
  );
}
