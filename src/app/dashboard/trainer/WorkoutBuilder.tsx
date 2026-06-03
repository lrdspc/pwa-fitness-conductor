'use client';
import React, { useState, useMemo } from 'react';
import { createWorkout, addExerciseToWorkout } from '@/app/actions/workout-actions';
import { Profile, ExerciseMetadata } from '@/lib/types';

export type WorkoutExerciseInput = {
  exercise_id: string;
  sets: number;
  reps: string;
  weight_kg: number;
  rest_seconds: number;
};

export default function WorkoutBuilder({ students, exercises, trainerId }: { students: Profile[], exercises: ExerciseMetadata[], trainerId: string }) {
  const [studentId, setStudentId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [workoutExercises, setWorkoutExercises] = useState<WorkoutExerciseInput[]>([{ exercise_id: '', sets: 3, reps: '10', weight_kg: 0, rest_seconds: 60 }]);
  const [loading, setLoading] = useState(false);

  const handleAddExercise = () => {
    setWorkoutExercises([...workoutExercises, { exercise_id: '', sets: 3, reps: '10', weight_kg: 0, rest_seconds: 60 }]);
  };

  const handleExerciseChange = (index: number, field: keyof WorkoutExerciseInput, value: string | number) => {
    const updated = [...workoutExercises];
    const item = { ...updated[index] };
    
    if (field === 'sets' || field === 'weight_kg' || field === 'rest_seconds') {
      (item[field] as number) = Number(value);
    } else if (field === 'exercise_id' || field === 'reps') {
      (item[field] as string) = String(value);
    }
    
    updated[index] = item;
    setWorkoutExercises(updated);
  };

  // ⚡ Bolt Performance Optimization:
  // Pre-computing a Map for exercise lookups to replace O(n) array `.find()`
  // calls inside the render map loop with O(1) Map `.get()` calls.
  // This reduces the complexity of rendering the exercise list from O(n*m) to O(n+m),
  // preventing performance degradation as the exercise library and workout length grow.
  const exercisesMap = useMemo(() => {
    const map = new Map<string, ExerciseMetadata>();
    for (const ex of exercises) {
      map.set(ex.id, ex);
    }
    return map;
  }, [exercises]);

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
            order_index: i,
            rest_seconds: Number(ex.rest_seconds)
          });
        }
      }
      alert('Treino criado com sucesso!');
      setTitle('');
      setDescription('');
      setWorkoutExercises([{ exercise_id: '', sets: 3, reps: '10', weight_kg: 0, rest_seconds: 60 }]);
    } catch (error) {
      console.error(error);
      alert('Erro ao criar treino');
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="brutalist-form">
      <div className="form-group">
        <label htmlFor="student-select">Aluno</label>
        <select id="student-select" value={studentId} onChange={e => setStudentId(e.target.value)} required>
          <option value="">Selecione um aluno...</option>
          {students.map(s => <option key={s.id} value={s.id}>{s.full_name || s.id}</option>)}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="workout-title">Título do Treino</label>
        <input id="workout-title" value={title} onChange={e => setTitle(e.target.value)} required placeholder="ex: Full Body A" />
      </div>

      <div className="form-group">
        <label htmlFor="workout-description">Descrição</label>
        <textarea id="workout-description" value={description} onChange={e => setDescription(e.target.value)} placeholder="Instruções gerais..." />
      </div>

      <h3>Exercícios</h3>
      {workoutExercises.map((we, index) => {
        const exerciseMetadata = we.exercise_id ? exercisesMap.get(we.exercise_id) : undefined;

        return (
          <div key={index} className="exercise-row" style={{ alignItems: 'center' }}>
            {exerciseMetadata?.thumbnail_url && (
              <img 
                src={exerciseMetadata.thumbnail_url}
                alt="Preview" 
                style={{ width: '60px', height: '60px', border: '2px solid black', objectFit: 'cover' }} 
              />
            )}
            <select value={we.exercise_id} onChange={e => handleExerciseChange(index, 'exercise_id', e.target.value)} required>
            <option value="">Selecionar Exercício</option>
            {exercises.map(ex => <option key={ex.id} value={ex.id}>{ex.name}</option>)}
          </select>
          <input type="number" placeholder="Séries" value={we.sets} onChange={e => handleExerciseChange(index, 'sets', e.target.value)} required min="1" />
          <input type="text" placeholder="Reps (ex: 10-12)" value={we.reps} onChange={e => handleExerciseChange(index, 'reps', e.target.value)} required />
          <input type="number" placeholder="Carga (kg)" value={we.weight_kg} onChange={e => handleExerciseChange(index, 'weight_kg', e.target.value)} />
          <input type="number" placeholder="Descanso (s)" value={we.rest_seconds} onChange={e => handleExerciseChange(index, 'rest_seconds', e.target.value)} required min="0" />
        </div>
        );
      })}
      <button type="button" onClick={handleAddExercise} className="brutalist-button secondary">+ Adicionar Exercício</button>
      
      <div style={{ marginTop: '2rem' }}>
        <button type="submit" disabled={loading} className="brutalist-button primary">
          {loading ? 'Salvando...' : 'Salvar Treino'}
        </button>
      </div>
    </form>
  );
}
