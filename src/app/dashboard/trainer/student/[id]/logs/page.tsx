import { createServerClient } from '@/lib/supabase/supabase-server';
import { getStudentWorkoutLogs } from '@/app/actions/log-actions';
import { notFound } from 'next/navigation';
import { EvolutionChart } from '@/components/ui/EvolutionChart';
import { formatStrengthForCharts } from '@/lib/utils/chart-utils';
import { ExportPdfButton } from '@/components/ui/ExportPdfButton';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function StudentLogsPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createServerClient();

  const { data: student } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .single();

  if (!student) return notFound();

  const logs = await getStudentWorkoutLogs(id);

  const exerciseMap = new Map<string, { name: string; logs: typeof logs }>();
  for (const log of logs || []) {
    const key = log.exercise_id;
    if (!exerciseMap.has(key)) {
      exerciseMap.set(key, { name: log.exercises?.name || 'Desconhecido', logs: [] });
    }
    exerciseMap.get(key)!.logs.push(log);
  }

  return (
    <div className="brutalist-container printable-report">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', margin: 0 }}>LOGS DE TREINO: {student.full_name?.toUpperCase()}</h1>
        <ExportPdfButton />
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>RESUMO</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
          <div style={{ border: '2px solid #000', padding: '1rem', textAlign: 'center' }}>
            <div style={{ color: '#39FF14', fontSize: '0.75rem' }}>TOTAL SÉRIES</div>
            <div style={{ fontSize: '2rem', fontWeight: '900' }}>{logs?.length || 0}</div>
          </div>
          <div style={{ border: '2px solid #000', padding: '1rem', textAlign: 'center' }}>
            <div style={{ color: '#39FF14', fontSize: '0.75rem' }}>EXERCÍCIOS</div>
            <div style={{ fontSize: '2rem', fontWeight: '900' }}>{exerciseMap.size}</div>
          </div>
          <div style={{ border: '2px solid #000', padding: '1rem', textAlign: 'center' }}>
            <div style={{ color: '#39FF14', fontSize: '0.75rem' }}>VOLUME TOTAL</div>
            <div style={{ fontSize: '2rem', fontWeight: '900' }}>
              {Math.round(logs?.reduce((acc, l) => acc + Number(l.weight) * Number(l.reps), 0) || 0)}KG
            </div>
          </div>
        </div>
      </div>

      {Array.from(exerciseMap.entries()).map(([exerciseId, { name, logs: exLogs }]) => {
        const chartData = formatStrengthForCharts(exLogs);
        return (
          <div key={exerciseId} className="card" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{name.toUpperCase()}</h3>
            <EvolutionChart
              title={name}
              data={chartData}
              dataKeys={['Carga (kg)']}
              colors={['#39FF14']}
            />
            <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                <thead>
                  <tr style={{ background: '#000', color: '#fff' }}>
                    <th style={{ padding: '0.5rem', textAlign: 'left', border: '2px solid black' }}>Data</th>
                    <th style={{ padding: '0.5rem', textAlign: 'left', border: '2px solid black' }}>Treino</th>
                    <th style={{ padding: '0.5rem', textAlign: 'left', border: '2px solid black' }}>Carga</th>
                    <th style={{ padding: '0.5rem', textAlign: 'left', border: '2px solid black' }}>Reps</th>
                    <th style={{ padding: '0.5rem', textAlign: 'left', border: '2px solid black' }}>RPE</th>
                    <th style={{ padding: '0.5rem', textAlign: 'left', border: '2px solid black' }}>Obs</th>
                  </tr>
                </thead>
                <tbody>
                  {exLogs.map((log) => (
                    <tr key={log.id}>
                      <td style={{ padding: '0.5rem', border: '2px solid black' }}>
                        {new Date(log.timestamp).toLocaleDateString('pt-BR')}
                      </td>
                      <td style={{ padding: '0.5rem', border: '2px solid black' }}>{log.workouts?.title || '-'}</td>
                      <td style={{ padding: '0.5rem', border: '2px solid black' }}>{log.weight}KG</td>
                      <td style={{ padding: '0.5rem', border: '2px solid black' }}>{log.reps}</td>
                      <td style={{ padding: '0.5rem', border: '2px solid black', textAlign: 'center' }}>
                        {log.rpe ? (
                          <span style={{
                            background: log.rpe >= 8 ? '#ff4444' : log.rpe >= 5 ? '#39FF14' : '#fff',
                            padding: '0.125rem 0.5rem',
                            fontWeight: 'bold',
                          }}>
                            {log.rpe}
                          </span>
                        ) : '—'}
                      </td>
                      <td style={{ padding: '0.5rem', border: '2px solid black', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {log.notes || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}

      {(!logs || logs.length === 0) && (
        <div className="card">
          <p>Nenhuma série registrada ainda.</p>
        </div>
      )}
    </div>
  );
}
