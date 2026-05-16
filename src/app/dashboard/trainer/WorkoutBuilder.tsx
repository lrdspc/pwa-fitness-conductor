'use client';
import { useState } from 'react';
import { createWorkout, addExerciseToWorkout } from '@/app/actions/workout-actions';

export default function WorkoutBuilder({ students, exercises, trainerId }: { students: any[], exercises: any[], trainerId: string }) {
  const [studentId, setStudentId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [workoutExercises, setWorkoutExercises] = useState([{ exercise_id: '', sets: 3, reps: '10', weight_kg: 0 }]);
  const [loading, setLoading] = useState(false);

  const handleAddExercise = () => {
    setWorkoutExercises([...workoutExercises, { exercise_id: '', sets: 3, reps: '10', weight_kg: 0 }]);
  };

  const handleExerciseChange = (index: number, field: string, value: string | number) => {
    const updated = [...workoutExercises];
    (updated[index] as any)[field] = value;
    setWorkoutExercises(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const workout = await createWorkout({ trainer_id: trainerId, student_id: studentId, title, description });
      for (let i = 0; i < workoutExercises.length; i++) {
        const ex = workoutExercises[i];
        if (ex.exercise_id) {
          await addExerciseToWorkout({
            workout_id: workout.id,
            exercise_id: ex.exercise_id,
            sets: Number(ex.sets),
            reps: ex.reps,
            weight_kg: Number(ex.weight_kg),
            order_index: i
          });
        }
      }
      alert('Workout created successfully!');
      setTitle('');
      setDescription('');
      setWorkoutExercises([{ exercise_id: '', sets: 3, reps: '10', weight_kg: 0 }]);
    } catch (error) {
      console.error(error);
      alert('Error creating workout');
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="brutalist-form">
      <div className="form-group">
        <label>Student</label>
        <select value={studentId} onChange={e => setStudentId(e.target.value)} required>
          <option value="">Select a student...</option>
          {students.map(s => <option key={s.id} value={s.id}>{s.full_name || s.id}</option>)}
        </select>
      </div>

      <div className="form-group">
        <label>Workout Title</label>
        <input value={title} onChange={e => setTitle(e.target.value)} required placeholder="e.g., Full Body A" />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="General instructions..." />
      </div>

      <h3>Exercises</h3>
      {workoutExercises.map((we, index) => (
        <div key={index} className="exercise-row">
          <select value={we.exercise_id} onChange={e => handleExerciseChange(index, 'exercise_id', e.target.value)} required>
            <option value="">Select Exercise</option>
            {exercises.map(ex => <option key={ex.id} value={ex.id}>{ex.name}</option>)}
          </select>
          <input type="number" placeholder="Sets" value={we.sets} onChange={e => handleExerciseChange(index, 'sets', e.target.value)} required min="1" />
          <input type="text" placeholder="Reps (e.g. 10-12)" value={we.reps} onChange={e => handleExerciseChange(index, 'reps', e.target.value)} required />
          <input type="number" placeholder="Weight (kg)" value={we.weight_kg} onChange={e => handleExerciseChange(index, 'weight_kg', e.target.value)} />
        </div>
      ))}
      <button type="button" onClick={handleAddExercise} className="brutalist-button secondary">+ Add Exercise</button>
      
      <div style={{ marginTop: '2rem' }}>
        <button type="submit" disabled={loading} className="brutalist-button primary">
          {loading ? 'Saving...' : 'Save Workout'}
        </button>
      </div>
    </form>
  );
}
