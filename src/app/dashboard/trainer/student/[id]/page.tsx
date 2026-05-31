import React from 'react';
import { createServerClient } from '@/lib/supabase/supabase-server';
import { getStudentPhysicalHistory } from '@/app/actions/assessment-actions';
import AssessmentForm from './AssessmentForm';
import { notFound } from 'next/navigation';
import { EvolutionChart } from '@/components/ui/EvolutionChart';
import { formatMetricsForCharts } from '@/lib/utils/chart-utils';
import { ChatWindow } from '@/components/ui/ChatWindow';
import { ExportPdfButton } from '@/components/ui/ExportPdfButton';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function StudentDetailPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createServerClient();
  
  // Get current trainer user
  const { data: { user: trainerUser } } = await supabase.auth.getUser();

  // Fetch student profile
  const { data: student, error: studentError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .single();

  if (studentError || !student) {
    return notFound();
  }

  const history = await getStudentPhysicalHistory(id);
  const chartData = history ? formatMetricsForCharts(history) : [];

  return (
    <div className="brutalist-container printable-report">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', margin: 0 }}>ALUNO: {student.full_name?.toUpperCase()}</h1>
        <ExportPdfButton />
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', marginBottom: '3rem' }}>
        <section>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', background: '#000', color: '#fff', display: 'inline-block', padding: '0 0.5rem' }}>EVOLUÇÃO VISUAL</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <EvolutionChart 
              title="Peso Corporal" 
              data={chartData} 
              dataKeys={['Peso (kg)']} 
              colors={['#39FF14']} 
            />
            <EvolutionChart 
              title="Medidas de Tronco" 
              data={chartData} 
              dataKeys={['Cintura (cm)', 'Abdômen (cm)', 'Peitoral (cm)']} 
              colors={['#00FFFF', '#FF00FF', '#000000']} 
            />
          </div>
        </section>

        {trainerUser && (
          <section>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', background: '#000', color: '#fff', display: 'inline-block', padding: '0 0.5rem' }}>CHAT DE SUPORTE</h2>
            <ChatWindow 
              currentUserId={trainerUser.id} 
              otherUserId={id} 
              otherUserName={student.full_name || 'Aluno'} 
            />
          </section>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', alignItems: 'start' }}>
        <AssessmentForm studentId={id} />
        
        <div className="card">
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Histórico de Avaliações</h2>
          {history && history.length > 0 ? (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#000', color: '#fff' }}>
                    <th style={{ padding: '0.5rem', textAlign: 'left', border: '2px solid black' }}>Data</th>
                    <th style={{ padding: '0.5rem', textAlign: 'left', border: '2px solid black' }}>Peso (kg)</th>
                    <th style={{ padding: '0.5rem', textAlign: 'left', border: '2px solid black' }}>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((entry: any) => {
                    const formattedDate = new Date(entry.created_at).toLocaleDateString('pt-BR');
                    return (
                      <tr key={entry.id}>
                        <td style={{ padding: '0.5rem', border: '2px solid black' }}>{formattedDate}</td>
                        <td style={{ padding: '0.5rem', border: '2px solid black' }}>{entry.weight_kg}</td>
                        <td style={{ padding: '0.5rem', border: '2px solid black' }}>
                          <button
                            className="brutalist-button secondary"
                            style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}
                            aria-label={`Detalhes da avaliação do dia ${formattedDate}`}
                          >
                            DETALHES
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p>Nenhuma avaliação registrada ainda.</p>
          )}
        </div>
      </div>
    </div>
  );
}
