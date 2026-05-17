'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BrutalistButton } from '@/components/ui/BrutalistButton';
import { syncWorkoutLogs } from '@/lib/utils/sync-manager';
import { createClient } from '@/lib/supabase/supabase';
import { ExerciseEntry, WorkoutLog } from '@/lib/types';
import { createSession, updateSession } from '@/app/actions/session-actions';
import { getLatestLogsPerExercise } from '@/app/actions/log-actions';

function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
}

export default function WorkoutPlayer({ workoutId, exercises }: { workoutId: string; exercises: ExerciseEntry[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [finished, setFinished] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [totalSets, setTotalSets] = useState(0);
  const [totalVolume, setTotalVolume] = useState(0);
  const [completedPerExercise, setCompletedPerExercise] = useState<Record<number, number>>({});
  const [prevLogs, setPrevLogs] = useState<Record<string, { weight: number; reps: number }>>({});
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const [rpe, setRpe] = useState('');
  const [notes, setNotes] = useState('');
  const [restSeconds, setRestSeconds] = useState(0);

  const queryClient = useQueryClient();
  const router = useRouter();
  const current = exercises[currentIndex];
  const done = completedPerExercise[currentIndex] || 0;

  useEffect(() => {
    if (isPaused || finished) return;
    const id = setInterval(() => setElapsed(p => p + 1), 1000);
    return () => clearInterval(id);
  }, [isPaused, finished]);

  useEffect(() => {
    if (restSeconds <= 0) return;
    const id = setInterval(() => setRestSeconds(p => p - 1), 1000);
    return () => clearInterval(id);
  }, [restSeconds]);

  useEffect(() => {
    (async () => {
      try {
        const s = await createSession(workoutId);
        if (s) { setSessionId(s.id); if (s.current_exercise_index > 0) setCurrentIndex(s.current_exercise_index); }
      } catch (e) { console.error(e); }
    })();
  }, [workoutId]);

  useEffect(() => {
    const fetchPrevLogs = async () => {
      try {
        const { data: { user } } = await createClient().auth.getUser();
        if (!user) return;
        const logs = await getLatestLogsPerExercise(user.id);
        const map: Record<string, { weight: number; reps: number }> = {};
        for (const l of logs) {
          const w = Number(l.weight);
          const r = Number(l.reps);
          if (!isNaN(w) && !isNaN(r)) {
            map[l.exercise_id] = { weight: w, reps: r };
          }
        }
        setPrevLogs(map);
      } catch (e) { console.error(e); }
    };
    fetchPrevLogs();
  }, [workoutId]);

  const mutation = useMutation({
    mutationFn: syncWorkoutLogs,
    onMutate: async (nl: WorkoutLog[]) => {
      await queryClient.cancelQueries({ queryKey: ['workout', workoutId] });
      const prev = queryClient.getQueryData<WorkoutLog[]>(['workout', workoutId]);
      queryClient.setQueryData(['workout', workoutId], (old: WorkoutLog[] | undefined) => [...(old || []), ...nl]);
      return { prev };
    },
    onError: (_, __, ctx) => { queryClient.setQueryData(['workout', workoutId], ctx?.prev); },
  });

  const logSet = () => {
    const w = parseFloat(weight); const r = parseInt(reps);
    if (!w || !r) return;
    mutation.mutate([{ workoutId, exerciseId: current.exercise_id, weight: w, reps: r, timestamp: new Date().toISOString(), rpe: rpe ? parseInt(rpe) : undefined, notes: notes || undefined }]);
    setTotalSets(p => p + 1); setTotalVolume(p => p + w * r);
    setCompletedPerExercise(p => ({ ...p, [currentIndex]: (p[currentIndex] || 0) + 1 }));
    if (sessionId) updateSession(sessionId, { current_exercise_index: currentIndex, total_sets_completed: totalSets + 1, total_volume: totalVolume + w * r }).catch(() => {});
    setRestSeconds(current.rest_seconds || 60); setWeight(String(w)); setReps(''); setRpe(''); setNotes('');
  };

  const next = () => {
    if (currentIndex < exercises.length - 1) { setCurrentIndex(i => i + 1); const nx = exercises[currentIndex + 1]; setWeight(String(nx.weight_kg || '')); setReps(''); setRestSeconds(0); }
    else finish();
  };
  const prev = () => { if (currentIndex > 0) { setCurrentIndex(i => i - 1); setRestSeconds(0); } };
  const pause = async () => { if (sessionId) await updateSession(sessionId, { status: 'paused' }); setIsPaused(true); };
  const resume = async () => { if (sessionId) await updateSession(sessionId, { status: 'started' }); setIsPaused(false); };
  const finish = async () => { if (sessionId) await updateSession(sessionId, { status: 'completed', total_sets_completed: totalSets, total_volume: totalVolume }); setFinished(true); };
  const abandon = async () => { if (!confirm('Abandonar treino?')) return; if (sessionId) await updateSession(sessionId, { status: 'abandoned' }); router.push('/dashboard/student'); };

  if (exercises.length === 0) return <div className="card">Nenhum exercício.</div>;

  if (finished) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🏆</div>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>TREINO CONCLUÍDO!</h2>
        <p style={{ opacity: 0.5, marginBottom: '2rem' }}>Duração: {formatTime(elapsed)}</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginBottom: '2rem' }}>
          <div><div style={{ fontSize: '0.75rem', opacity: 0.5 }}>SÉRIES</div><div style={{ fontSize: '2.5rem', fontWeight: 900 }}>{totalSets}</div></div>
          <div><div style={{ fontSize: '0.75rem', opacity: 0.5 }}>VOLUME</div><div style={{ fontSize: '2.5rem', fontWeight: 900 }}>{Math.round(totalVolume)}kg</div></div>
        </div>
        <BrutalistButton onClick={() => router.push('/dashboard/student')} variant="primary" style={{ width: '100%' }}>VOLTAR</BrutalistButton>
      </div>
    );
  }

  if (isPaused) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>⏸️</div>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>TREINO PAUSADO</h2>
        <p style={{ opacity: 0.5, marginBottom: '2rem' }}>{formatTime(elapsed)}</p>
        <BrutalistButton onClick={resume} variant="primary" style={{ width: '100%', marginBottom: '0.75rem' }}>RETOMAR</BrutalistButton>
        <BrutalistButton onClick={abandon} variant="secondary" style={{ width: '100%', color: '#ff4444', borderColor: '#ff4444' }}>ABANDONAR</BrutalistButton>
      </div>
    );
  }

  const prevForEx = prevLogs[current?.exercise_id];
  const progress = exercises.length > 0 ? ((currentIndex + 1) / exercises.length) * 100 : 0;

  return (
    <div style={{ maxWidth: '480px', margin: '0 auto', padding: '0 0.5rem' }}>
      <div style={{ height: '4px', background: '#222', borderRadius: '2px', marginBottom: '1.5rem', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${progress}%`, background: '#39FF14', transition: 'width 0.3s' }} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <span style={{ fontFamily: 'monospace', fontSize: '1.25rem', fontWeight: 700 }}>{formatTime(elapsed)}</span>
        <button onClick={pause} style={{ background: 'none', border: '2px solid #333', borderRadius: '50%', width: '40px', height: '40px', color: '#fff', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>⏸</button>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ fontSize: '0.75rem', opacity: 0.4, marginBottom: '0.5rem' }}>EXERCÍCIO {currentIndex + 1} DE {exercises.length}</div>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.5rem' }}>{current.exercises.name}</h2>
        <div style={{ fontSize: '1.1rem', opacity: 0.6 }}>{current.sets}S x {current.reps}R{current.weight_kg ? ` · ${current.weight_kg}kg` : ''}</div>
        {prevForEx && <div style={{ fontSize: '0.85rem', marginTop: '0.5rem', opacity: 0.4 }}>Último: {prevForEx.weight}kg x {prevForEx.reps}R</div>}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
        {Array.from({ length: current.sets }).map((_, i) => (
          <div key={i} style={{ width: '40px', height: '40px', borderRadius: '8px', border: '2px solid', borderColor: i < done ? '#39FF14' : '#333', background: i < done ? '#39FF1422' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 700, color: i < done ? '#39FF14' : '#555' }}>
            {i < done ? '✓' : i + 1}
          </div>
        ))}
      </div>

      {restSeconds > 0 ? (
        <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
          <div style={{ fontSize: '0.75rem', opacity: 0.4, marginBottom: '0.5rem' }}>DESCANSO</div>
          <div style={{ fontSize: '4rem', fontWeight: 900, fontFamily: 'monospace', marginBottom: '1.5rem' }}>{formatTime(restSeconds)}</div>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <input type="number" step="0.5" placeholder="KG" value={weight} onChange={e => setWeight(e.target.value)} style={{ flex: 1, padding: '0.75rem', border: '2px solid #333', borderRadius: '6px', fontSize: '1.1rem', background: '#000', color: '#fff', textAlign: 'center' }} />
            <input type="number" min="1" placeholder="REPS" value={reps} onChange={e => setReps(e.target.value)} style={{ flex: 1, padding: '0.75rem', border: '2px solid #333', borderRadius: '6px', fontSize: '1.1rem', background: '#000', color: '#fff', textAlign: 'center' }} />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
            <select value={rpe} onChange={e => setRpe(e.target.value)} style={{ flex: 1, padding: '0.75rem', border: '2px solid #333', borderRadius: '6px', fontSize: '1rem', background: '#000', color: '#fff' }}>
              <option value="">RPE</option>
              {[6, 7, 8, 9, 10].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
            <input type="text" placeholder="Notas" value={notes} onChange={e => setNotes(e.target.value)} style={{ flex: 2, padding: '0.75rem', border: '2px solid #333', borderRadius: '6px', fontSize: '0.9rem', background: '#000', color: '#fff' }} />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <BrutalistButton variant="primary" style={{ flex: 2 }} onClick={logSet} disabled={!weight || !reps}>REGISTRAR SÉRIE</BrutalistButton>
            <BrutalistButton variant="secondary" style={{ flex: 1 }} onClick={() => setRestSeconds(0)}>PULAR</BrutalistButton>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <input type="number" step="0.5" placeholder="KG" value={weight} onChange={e => setWeight(e.target.value)} style={{ flex: 1, padding: '0.75rem', border: '2px solid #333', borderRadius: '6px', fontSize: '1.1rem', background: '#000', color: '#fff', textAlign: 'center' }} />
            <input type="number" min="1" placeholder="REPS" value={reps} onChange={e => setReps(e.target.value)} style={{ flex: 1, padding: '0.75rem', border: '2px solid #333', borderRadius: '6px', fontSize: '1.1rem', background: '#000', color: '#fff', textAlign: 'center' }} />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <select value={rpe} onChange={e => setRpe(e.target.value)} style={{ flex: 1, padding: '0.75rem', border: '2px solid #333', borderRadius: '6px', fontSize: '1rem', background: '#000', color: '#fff' }}>
              <option value="">RPE</option>
              {[6, 7, 8, 9, 10].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
            <input type="text" placeholder="Notas" value={notes} onChange={e => setNotes(e.target.value)} style={{ flex: 2, padding: '0.75rem', border: '2px solid #333', borderRadius: '6px', fontSize: '0.9rem', background: '#000', color: '#fff' }} />
          </div>
          <BrutalistButton variant="primary" style={{ width: '100%', marginBottom: '1.5rem', padding: '1rem' }} onClick={logSet} disabled={!weight || !reps}>REGISTRAR SÉRIE</BrutalistButton>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <BrutalistButton variant="secondary" style={{ flex: 1 }} onClick={prev} disabled={currentIndex === 0}>ANTERIOR</BrutalistButton>
            <BrutalistButton variant="secondary" style={{ flex: 1 }} onClick={next}>{currentIndex === exercises.length - 1 ? 'FINALIZAR' : 'PRÓXIMO'}</BrutalistButton>
          </div>
        </div>
      )}

      <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid #222' }}>
        {exercises.map((ex, i) => (
          <div key={`${ex.exercise_id}-${i}`} onClick={() => { setCurrentIndex(i); setRestSeconds(0); }} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.6rem 0.5rem', cursor: 'pointer', opacity: i < currentIndex ? 0.3 : 1 }}>
            <span style={{ width: '24px', textAlign: 'center', fontSize: '0.85rem', opacity: 0.4 }}>{i + 1}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.9rem', fontWeight: i === currentIndex ? 700 : 400 }}>{ex.exercises.name}</div>
              <div style={{ fontSize: '0.75rem', opacity: 0.4 }}>{ex.sets}S x {ex.reps}R</div>
            </div>
            {i === currentIndex && <span style={{ color: '#39FF14', fontSize: '0.75rem' }}>▶</span>}
          </div>
        ))}
      </div>

      <BrutalistButton onClick={abandon} variant="secondary" style={{ width: '100%', marginTop: '1.5rem', color: '#ff4444', borderColor: '#ff4444', fontSize: '0.8rem' }}>ABANDONAR TREINO</BrutalistButton>
    </div>
  );
}
