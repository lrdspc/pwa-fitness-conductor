import { BrutalistButton } from "@/components/ui/BrutalistButton";
'use client';
import { useState } from 'react';
import { syncWorkoutLogs } from '@/lib/sync-manager';

export default function WorkoutPlayer({ workoutId, exercises }: { workoutId: string, exercises: any[] }) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [logs, setLogs] = useState<any[]>([]);
  const [finished, setFinished] = useState(false);

  const currentExercise = exercises[currentExerciseIndex];

  const logSet = (weight: number, reps: number) => {
    const newLog = {
      workoutId,
      exerciseId: currentExercise.exercise_id,
      weight,
      reps,
      timestamp: new Date().toISOString()
    };
    setLogs([...logs, newLog]);
    
    // In a real scenario, this would use TanStack Query or IndexedDB for offline-first logging
    syncWorkoutLogs([newLog]);
    alert(`Set logged: ${weight}kg x ${reps} reps`);
  };

  const nextExercise = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
    } else {
      setFinished(true);
      // Final sync or API call to mark workout complete
    }
  };

  const prevExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1);
    }
  };

  if (exercises.length === 0) {
    return <div className="card">No exercises configured for this workout.</div>;
  }

  if (finished) {
    return (
      <div className="card" style={{ textAlign: 'center', background: '#000', color: '#fff' }}>
        <h2>Workout Complete!</h2>
        <p>You have logged {logs.length} sets. Great job!</p>
        <button onClick={() => window.location.href = '/dashboard/student'} className="brutalist-button secondary" style={{ marginTop: '1rem' }}>
          Back to Dashboard
        </BrutalistButton>
      </div>
    );
  }

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <span style={{ fontWeight: 'bold' }}>Exercise {currentExerciseIndex + 1} of {exercises.length}</span>
      </div>
      
      <h2 style={{ fontSize: '2rem', margin: '0 0 1rem 0' }}>{currentExercise.exercises.name}</h2>
      
      <div style={{ background: '#f4f4f0', padding: '1rem', border: '2px solid #000', marginBottom: '1.5rem' }}>
        <p style={{ margin: '0 0 0.5rem 0' }}><strong>Target Sets:</strong> {currentExercise.sets}</p>
        <p style={{ margin: '0 0 0.5rem 0' }}><strong>Target Reps:</strong> {currentExercise.reps}</p>
        <p style={{ margin: '0' }}><strong>Suggested Weight:</strong> {currentExercise.weight_kg ? `${currentExercise.weight_kg}kg` : 'Bodyweight'}</p>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <h3>Log Set</h3>
        <form onSubmit={(e) => {
          e.preventDefault();
          const form = e.target as HTMLFormElement;
          const w = parseFloat((form.elements.namedItem('weight') as HTMLInputElement).value);
          const r = parseInt((form.elements.namedItem('reps') as HTMLInputElement).value);
          logSet(w, r);
        }} className="exercise-row">
          <input type="number" name="weight" placeholder="Weight (kg)" required step="0.5" defaultValue={currentExercise.weight_kg} />
          <input type="number" name="reps" placeholder="Reps Done" required min="1" />
          <button type="submit" className="brutalist-button primary" style={{ gridColumn: 'span 2' }}>Log Set</BrutalistButton>
        </form>
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <BrutalistButton onClick={prevExercise} disabled={currentExerciseIndex === 0} variant="secondary" style={{ flex: 1 }}>
          Previous
        </BrutalistButton>
        <BrutalistButton onClick={nextExercise} variant="primary" style={{ flex: 1 }}>
          {currentExerciseIndex === exercises.length - 1 ? 'Finish Workout' : 'Next Exercise'}
        </BrutalistButton>
      </div>
    </div>
  );
}
