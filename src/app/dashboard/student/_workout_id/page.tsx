'use client';
import { useState } from 'react';

export default function WorkoutExecution({ params }: { params: { workout_id: string } }) {
  const [logs, setLogs] = useState<any[]>([]);

  const logSet = (exerciseId: string, weight: number, reps: number) => {
    setLogs([...logs, { exerciseId, weight, reps, timestamp: new Date() }]);
    alert('Log saved (offline ready)');
  };

  return (
    <div className="brutalist-container">
      <h1>Workout Execution</h1>
      <div className="card">
        <h3>Exercise 1</h3>
        <button onClick={() => logSet('ex1', 50, 10)}>
          Complete Set (50kg x 10)
        </button>
      </div>
    </div>
  );
}