import { createClient } from '@/lib/supabase-server';
import { createWorkout } from '@/app/actions/workout-actions';

export default async function TrainerDashboard() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="brutalist-container">
      <h1>Trainer Dashboard</h1>
      <form action={async (formData) => {
        'use server';
        await createWorkout({
          trainer_id: user!.id,
          student_id: formData.get('student_id') as string,
          title: formData.get('title') as string,
          description: formData.get('description') as string,
        });
      }} className="card">
        <input name="student_id" placeholder="Student ID" required />
        <input name="title" placeholder="Workout Title" required />
        <textarea name="description" placeholder="Description" />
        <button type="submit">Create Workout</button>
      </form>
    </div>
  );
}
