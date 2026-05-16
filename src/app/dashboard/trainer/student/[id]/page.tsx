import React from 'react';
import { createServerClient } from '@/lib/supabase/supabase-server';
import { getStudentPhysicalHistory } from '@/app/actions/assessment-actions';
import AssessmentForm from './AssessmentForm';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function StudentDetailPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createServerClient();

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

  return (
    <div className="brutalist-container">
      <h1>Aluno: {student.full_name}</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
        <AssessmentForm studentId={id} />
        
        <div className="brutalist-card">
          <h2>Histórico de Avaliações</h2>
          {history && history.length > 0 ? (
            <div style={{ overflowX: 'auto' }}>
              <table className="brutalist-table">
                <thead>
                  <tr>
                    <th>Data</th>
                    <th>Peso (kg)</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((entry: any) => (
                    <tr key={entry.id}>
                      <td>{new Date(entry.created_at).toLocaleDateString('pt-BR')}</td>
                      <td>{entry.weight_kg}</td>
                      <td>
                        {/* Placeholder for details view */}
                        <button className="brutalist-button secondary">Ver Detalhes</button>
                      </td>
                    </tr>
                  ))}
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
