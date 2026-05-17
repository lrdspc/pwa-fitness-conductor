'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BrutalistButton } from '@/components/ui/BrutalistButton';
import { syncWorkoutLogs } from '@/lib/utils/sync-manager';
import { ExerciseEntry, WorkoutLog } from '@/lib/types';
import { ExerciseVideoModal } from '@/components/ui/ExerciseVideoModal';
import { createSession, updateSession } from '@/app/actions/session-actions';
import { getLatestLogsPerExercise } from '@/app/actions/log-actions';

export default function WorkoutPlayer({ workoutId, exercises }: { workoutId: string, exercises: ExerciseEntry[] }) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const queryClient = useQueryClient();
  const router = useRouter();
  const [finished, setFinished] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [isResting, setIsResting] = useState(false);
  const [restTimeRemaining, setRestTimeRemaining] = useState(0);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [totalSets, setTotalSets] = useState(0);
  const [totalVolume, setTotalVolume] = useState(0);
  const [previousLogs, setPreviousLogs] = useState<Record<string, { weight: number; reps: number }>>({});

  const currentExercise = exercises[currentExerciseIndex];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isResting && restTimeRemaining > 0 && !isPaused) {
      interval = setInterval(() => {
        setRestTimeRemaining((prev) => prev - 1);
      }, 1000);
    } else if (restTimeRemaining === 0) {
      setIsResting(false);
    }
    return () => clearInterval(interval);
  }, [isResting, restTimeRemaining, isPaused]);

  useEffect(() => {
    const init = async () => {
      try {
        const session = await createSession(workoutId);
        if (session) {
          setSessionId(session.id);
          if (session.current_exercise_index > 0) {
            setCurrentExerciseIndex(session.current_exercise_index);
          }
        }
      } catch (e) {
        console.error('Failed to create session:', e);
      }
    };
    init();
  }, [workoutId]);

  useEffect(() => {
    const fetchPrevious = async () => {
      try {
        const logs = await getLatestLogsPerExercise(workoutId);
        const map: Record<string, { weight: number; reps: number }> = {};
        for (const log of logs) {
          map[log.exercise_id] = { weight: Number(log.weight), reps: Number(log.reps) };
        }
        setPreviousLogs(map);
      } catch (e) {
        console.error('Failed to fetch previous logs:', e);
      }
    };
    fetchPrevious();
  }, [workoutId]);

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

  const logSet = (weight: number, reps: number, rpe?: number, notes?: string) => {
    mutation.mutate([{
      workoutId,
      exerciseId: exercises[currentExerciseIndex].exercise_id,
      weight,
      reps,
      timestamp: new Date().toISOString(),
      rpe,
      notes,
    }]);

    setTotalSets(prev => prev + 1);
    setTotalVolume(prev => prev + weight * reps);

    if (sessionId) {
      updateSession(sessionId, {
        current_exercise_index: currentExerciseIndex,
        total_sets_completed: totalSets + 1,
        total_volume: totalVolume + weight * reps,
      }).catch(() => {});
    }

    setRestTimeRemaining(currentExercise.rest_seconds || 60);
    setIsResting(true);
  };

  const nextExercise = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setIsResting(false);
    } else {
      handleFinish();
    }
  };

  const prevExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1);
      setIsResting(false);
    }
  };

  const handlePause = async () => {
    if (sessionId) {
      await updateSession(sessionId, { status: 'paused' });
    }
    setIsPaused(true);
  };

  const handleResume = async () => {
    if (sessionId) {
      await updateSession(sessionId, { status: 'started' });
    }
    setIsPaused(false);
  };

  const handleFinish = async () => {
    if (sessionId) {
      await updateSession(sessionId, {
        status: 'completed',
        total_sets_completed: totalSets,
        total_volume: totalVolume,
      });
    }
    setFinished(true);
  };

  const handleAbandon = async () => {
    if (!confirm('Tem certeza que deseja abandonar este treino?')) return;
    if (sessionId) {
      await updateSession(sessionId, { status: 'abandoned' });
    }
    router.push('/dashboard/student');
  };

  const previousForExercise = previousLogs[currentExercise?.exercise_id];

  if (exercises.length === 0) {
    return <div className="card">Nenhum exercício configurado para este treino.</div>;
  }

  if (finished) {
    return (
      <div className="brutalist-container" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '80vh', textAlign: 'center' }}>
        <div className="card" style={{ background: '#000', color: '#fff' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>TREINO CONCLUÍDO!</h2>
          <p style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>BOM TRABALHO, GUERREIRO.</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem', marginTop: '2rem' }}>
            <div style={{ border: '2px solid #39FF14', padding: '1rem' }}>
              <div style={{ color: '#39FF14', fontSize: '0.75rem' }}>SÉRIES TOTAIS</div>
              <div style={{ fontSize: '2rem', fontWeight: '900' }}>{totalSets}</div>
            </div>
            <div style={{ border: '2px solid #39FF14', padding: '1rem' }}>
              <div style={{ color: '#39FF14', fontSize: '0.75rem' }}>VOLUME TOTAL</div>
              <div style={{ fontSize: '2rem', fontWeight: '900' }}>{Math.round(totalVolume)}KG</div>
            </div>
          </div>
          <BrutalistButton onClick={() => router.push('/dashboard/student')} variant="secondary" style={{ width: '100%' }}>
            VOLTAR AO DASHBOARD
          </BrutalistButton>
        </div>
      </div>
    );
  }

  if (isPaused) {
    return (
      <div className="brutalist-container" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '80vh', textAlign: 'center' }}>
        <div className="card" style={{ background: '#000', color: '#fff' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>TREINO PAUSADO</h2>
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>Exercício {currentExerciseIndex + 1}: {currentExercise.exercises.name}</p>
          <BrutalistButton onClick={handleResume} variant="primary" style={{ width: '100%', marginBottom: '1rem' }}>
            RETOMAR TREINO
          </BrutalistButton>
          <BrutalistButton onClick={handleAbandon} variant="secondary" style={{ width: '100%' }}>
            ABANDONAR TREINO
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
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {currentExercise.exercises.video_url && (
              <BrutalistButton
                onClick={() => setShowVideo(true)}
                style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}
                variant="secondary"
              >
                VÍDEO
              </BrutalistButton>
            )}
            <BrutalistButton
              onClick={handlePause}
              style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}
              variant="secondary"
            >
              PAUSAR
            </BrutalistButton>
          </div>
        </div>

        <h2 style={{ fontSize: 'clamp(1.5rem, 5vw, 2.5rem)', marginBottom: '1.5rem' }}>{currentExercise.exercises.name}</h2>

        <div style={{ background: '#000', color: '#fff', padding: '1rem', border: '4px solid #000', marginBottom: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={{ color: '#39FF14', marginBottom: '0.25rem' }}>META</label>
            <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{currentExercise.sets}S x {currentExercise.reps}R</div>
          </div>
          <div>
            <label style={{ color: '#39FF14', marginBottom: '0.25rem' }}>CARGA</label>
            <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{currentExercise.weight_kg ? `${currentExercise.weight_kg}KG` : 'CORPO'}</div>
          </div>
          <div>
            <label style={{ color: '#39FF14', marginBottom: '0.25rem' }}>ÚLTIMO</label>
            <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
              {previousForExercise ? `${previousForExercise.weight}KG x ${previousForExercise.reps}R` : '—'}
            </div>
          </div>
        </div>

        <form key={currentExerciseIndex} onSubmit={(e) => {
          e.preventDefault();
          const form = e.target as HTMLFormElement;
          const w = parseFloat((form.elements.namedItem('weight') as HTMLInputElement).value);
          const r = parseInt((form.elements.namedItem('reps') as HTMLInputElement).value);
          const rpeEl = form.elements.namedItem('rpe') as HTMLSelectElement;
          const rpe = rpeEl.value ? parseInt(rpeEl.value) : undefined;
          const notesEl = form.elements.namedItem('notes') as HTMLInputElement;
          const notes = notesEl.value || undefined;
          logSet(w, r, rpe, notes);
          form.reset();
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div className="form-group">
              <label>CARGA USADA</label>
              <input type="number" name="weight" placeholder="KG" required step="0.5" defaultValue={currentExercise.weight_kg} />
            </div>
            <div className="form-group">
              <label>REPS FEITAS</label>
              <input type="number" name="reps" placeholder="REPS" required min="1" />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="form-group">
              <label>RPE (1-10)</label>
              <select name="rpe" style={{ width: '100%', padding: '0.75rem', border: '3px solid black', fontSize: '1rem', fontFamily: 'inherit', background: '#fff' }}>
                <option value="">—</option>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>OBSERVAÇÕES</label>
              <input type="text" name="notes" placeholder="Como foi a série?" />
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

        <BrutalistButton onClick={handleAbandon} variant="secondary" style={{ width: '100%', marginTop: '1rem', color: '#ff4444', borderColor: '#ff4444' }}>
          ABANDONAR TREINO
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
