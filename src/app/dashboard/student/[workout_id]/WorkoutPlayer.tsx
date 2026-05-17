'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BrutalistButton } from '@/components/ui/BrutalistButton';
import { syncWorkoutLogs } from '@/lib/utils/sync-manager';
import { ExerciseEntry, WorkoutLog } from '@/lib/types';
import { ExerciseVideoModal } from '@/components/ui/ExerciseVideoModal';

export default function WorkoutPlayer({ workoutId, exercises }: { workoutId: string, exercises: ExerciseEntry[] }) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const queryClient = useQueryClient();
  const router = useRouter();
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

  const [oneRM, setOneRM] = useState<number | null>(null);

  const calculate1RM = (weight: number, reps: number) => {
    if (reps === 1) return weight;
    return weight * (1 + reps / 30); // Brzycki formula
  };

  const logSet = (weight: number, reps: number) => {
    setOneRM(calculate1RM(weight, reps));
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
      setIsResting(false);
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
      <div className="brutalist-container" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '80vh', textAlign: 'center' }}>
        <div className="card" style={{ background: '#000', color: '#fff' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>TREINO CONCLUÍDO!</h2>
          <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>BOM TRABALHO, GUERREIRO.</p>
          <BrutalistButton onClick={() => router.push('/dashboard/student')} variant="secondary" style={{ width: '100%' }}>
            VOLTAR AO DASHBOARD
          </BrutalistButton>
        </div>
      </div>
    );
  }

  if (isResting) {
    return (
      <div style={{ position: 'fixed', inset: 0, backgroundColor: '#39FF14', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '2rem' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 10vw, 5rem)', marginBottom: '1rem', border: '8px solid black', padding: '0.5rem 1.5rem', background: '#000', color: '#39FF14' }}>DESCANSO</h2>
        <div style={{ fontSize: 'clamp(4rem, 25vw, 12rem)', fontWeight: '900', fontFamily: 'Impact, sans-serif', color: '#000' }}>
          {Math.floor(restTimeRemaining / 60)}:{(restTimeRemaining % 60).toString().padStart(2, '0')}
        </div>
        <p style={{ fontWeight: 'bold', fontSize: '1.25rem', marginTop: '1rem', textAlign: 'center', textTransform: 'uppercase' }}>Respire. Prepare-se para a próxima série.</p>
        <BrutalistButton onClick={() => setIsResting(false)} variant="secondary" style={{ marginTop: '3rem', width: '100%', maxWidth: '400px' }}>
          PULAR DESCANSO
        </BrutalistButton>
      </div>
    );
  }

  return (
    <div className="brutalist-container">
      <div className="card" style={{ padding: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'center' }}>
          <span className="badge">EXERCÍCIO {currentExerciseIndex + 1} DE {exercises.length}</span>
          {currentExercise.exercises.video_url && (
            <BrutalistButton 
              onClick={() => setShowVideo(true)}
              style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}
              variant="secondary"
            >
              VÍDEO
            </BrutalistButton>
          )}
        </div>
        
        <h2 style={{ fontSize: 'clamp(1.5rem, 5vw, 2.5rem)', marginBottom: '1.5rem' }}>{currentExercise.exercises.name}</h2>
        
        <div style={{ background: '#000', color: '#fff', padding: '1rem', border: '4px solid #000', marginBottom: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={{ color: '#39FF14', marginBottom: '0.25rem' }}>META</label>
            <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{currentExercise.sets}S x {currentExercise.reps}R</div>
          </div>
          <div>
            <label style={{ color: '#39FF14', marginBottom: '0.25rem' }}>CARGA</label>
            <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{currentExercise.weight_kg ? `${currentExercise.weight_kg}KG` : 'CORPO'}</div>
          </div>
        </div>

        {oneRM && (
          <div style={{ border: '3px solid #000', padding: '0.75rem', marginBottom: '1.5rem', background: '#39FF14', textAlign: 'center' }}>
            <span style={{ fontWeight: 'bold', fontSize: '0.875rem' }}>ESTIMATIVA 1RM: {oneRM.toFixed(1)} KG</span>
          </div>
        )}

        <form key={currentExerciseIndex} onSubmit={(e) => {
          e.preventDefault();
          const form = e.target as HTMLFormElement;
          const w = parseFloat((form.elements.namedItem('weight') as HTMLInputElement).value);
          const r = parseInt((form.elements.namedItem('reps') as HTMLInputElement).value);
          logSet(w, r);
          form.reset();
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="form-group">
              <label htmlFor={`weight-input-${currentExerciseIndex}`}>CARGA USADA</label>
              <input id={`weight-input-${currentExerciseIndex}`} type="number" name="weight" placeholder="KG" required step="0.5" defaultValue={currentExercise.weight_kg} />
            </div>
            <div className="form-group">
              <label htmlFor={`reps-input-${currentExerciseIndex}`}>REPS FEITAS</label>
              <input id={`reps-input-${currentExerciseIndex}`} type="number" name="reps" placeholder="REPS" required min="1" />
            </div>
          </div>
          <BrutalistButton type="submit" variant="primary" style={{ marginBottom: '1.5rem' }}>REGISTRAR SÉRIE</BrutalistButton>
        </form>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <BrutalistButton onClick={prevExercise} disabled={currentExerciseIndex === 0} variant="secondary" style={{ flex: 1 }}>
            ANTERIOR
          </BrutalistButton>
          <BrutalistButton onClick={nextExercise} variant="secondary" style={{ flex: 1 }}>
            {currentExerciseIndex === exercises.length - 1 ? 'FINALIZAR' : 'PRÓXIMO'}
          </BrutalistButton>
        </div>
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
