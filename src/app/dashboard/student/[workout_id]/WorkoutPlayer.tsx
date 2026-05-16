'use client';
import { useState, useEffect } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BrutalistButton } from '@/components/ui/BrutalistButton';
import { syncWorkoutLogs } from '@/lib/utils/sync-manager';
import { ExerciseEntry, WorkoutLog } from '@/lib/types';
import { ExerciseVideoModal } from '@/components/ui/ExerciseVideoModal';

export default function WorkoutPlayer({ workoutId, exercises }: { workoutId: string, exercises: ExerciseEntry[] }) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const queryClient = useQueryClient();
  const [finished, setFinished] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  
  // Timer state
  const [isResting, setIsResting] = useState(false);
  const [restTimeRemaining, setRestTimeRemaining] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isResting && restTimeRemaining > 0) {
      interval = setInterval(() => {
        setRestTimeRemaining((prev) => prev - 1);
      }, 1000);
    } else if (restTimeRemaining === 0) {
      setIsResting(false);
    }
    return () => clearInterval(interval);
  }, [isResting, restTimeRemaining]);

  const mutation = useMutation({
    mutationFn: syncWorkoutLogs,
    onMutate: async (newLog: WorkoutLog[]) => {
      await queryClient.cancelQueries({ queryKey: ['workout', workoutId] });
      const previousLogs = queryClient.getQueryData<WorkoutLog[]>(['workout', workoutId]);
      queryClient.setQueryData(['workout', workoutId], (old: WorkoutLog[] | undefined) => [...(old || []), ...newLog]);
      return { previousLogs };
    },
    onError: (err, newLog, context) => {
      queryClient.setQueryData(['workout', workoutId], context?.previousLogs);
    },
  });

  const currentExercise = exercises[currentExerciseIndex];

  const logSet = (weight: number, reps: number) => {
    mutation.mutate([{
      workoutId,
      exerciseId: exercises[currentExerciseIndex].exercise_id,
      weight,
      reps,
      timestamp: new Date().toISOString()
    }]);
    
    // Start rest timer
    setRestTimeRemaining(currentExercise.rest_seconds || 60);
    setIsResting(true);
  };

  const nextExercise = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
    } else {
      setFinished(true);
    }
  };

  const prevExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1);
      setIsResting(false);
    }
  };

  if (exercises.length === 0) {
    return <div className="card">Nenhum exercício configurado para este treino.</div>;
  }

  if (finished) {
    return (
      <div className="card" style={{ textAlign: 'center', background: '#000', color: '#fff' }}>
        <h2>Treino Concluído!</h2>
        <p>Bom trabalho!</p>
        <BrutalistButton onClick={() => window.location.href = '/dashboard/student'} variant="secondary" style={{ marginTop: '1rem' }}>
          Voltar ao Dashboard
        </BrutalistButton>
      </div>
    );
  }

  if (isResting) {
    return (
      <div className="card" style={{ textAlign: 'center', backgroundColor: '#39FF14', border: '8px solid black' }}>
        <h2 style={{ fontSize: '3rem', margin: '1rem 0' }}>DESCANSO</h2>
        <div style={{ fontSize: '6rem', fontWeight: '900', margin: '2rem 0', fontFamily: 'monospace' }}>
          {Math.floor(restTimeRemaining / 60)}:{(restTimeRemaining % 60).toString().padStart(2, '0')}
        </div>
        <p style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Prepare-se para a próxima série!</p>
        <BrutalistButton onClick={() => setIsResting(false)} style={{ marginTop: '2rem', width: '100%' }}>
          Pular Descanso
        </BrutalistButton>
      </div>
    );
  }

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
        <span style={{ fontWeight: 'bold' }}>Exercício {currentExerciseIndex + 1} de {exercises.length}</span>
        {currentExercise.exercises.video_url && (
          <button 
            onClick={() => setShowVideo(true)}
            style={{ 
              background: '#000', 
              color: '#fff', 
              padding: '0.5rem 1rem', 
              fontSize: '0.75rem', 
              fontWeight: 'bold', 
              border: 'none', 
              cursor: 'pointer' 
            }}
          >
            VER EXECUÇÃO
          </button>
        )}
      </div>
      
      <h2 style={{ fontSize: '2rem', margin: '0 0 1rem 0' }}>{currentExercise.exercises.name}</h2>
      
      <div style={{ background: '#f4f4f0', padding: '1rem', border: '2px solid #000', marginBottom: '1.5rem' }}>
        <p style={{ margin: '0 0 0.5rem 0' }}><strong>Séries Meta:</strong> {currentExercise.sets}</p>
        <p style={{ margin: '0 0 0.5rem 0' }}><strong>Reps Meta:</strong> {currentExercise.reps}</p>
        <p style={{ margin: '0' }}><strong>Carga Sugerida:</strong> {currentExercise.weight_kg ? `${currentExercise.weight_kg}kg` : 'Peso Corporal'}</p>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <h3>Registrar Série</h3>
        <form onSubmit={(e) => {
          e.preventDefault();
          const form = e.target as HTMLFormElement;
          const w = parseFloat((form.elements.namedItem('weight') as HTMLInputElement).value);
          const r = parseInt((form.elements.namedItem('reps') as HTMLInputElement).value);
          logSet(w, r);
        }} className="exercise-row">
          <input type="number" name="weight" placeholder="Carga (kg)" required step="0.5" defaultValue={currentExercise.weight_kg} />
          <input type="number" name="reps" placeholder="Reps Feitas" required min="1" />
          <button type="submit" className="brutalist-button primary" style={{ gridColumn: 'span 2' }}>Registrar Série</button>
        </form>
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <BrutalistButton onClick={prevExercise} disabled={currentExerciseIndex === 0} variant="secondary" style={{ flex: 1 }}>
          Anterior
        </BrutalistButton>
        <BrutalistButton onClick={nextExercise} variant="primary" style={{ flex: 1 }}>
          {currentExerciseIndex === exercises.length - 1 ? 'Finalizar Treino' : 'Próximo Exercício'}
        </BrutalistButton>
      </div>

      {showVideo && currentExercise.exercises.video_url && (
        <ExerciseVideoModal 
          videoUrl={currentExercise.exercises.video_url} 
          onClose={() => setShowVideo(false)} 
        />
      )}
    </div>
  );
}
