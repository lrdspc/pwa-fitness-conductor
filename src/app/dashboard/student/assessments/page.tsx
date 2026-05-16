import React from 'react';
import { createServerClient } from '@/lib/supabase/supabase-server';
import { getStudentPhysicalHistory } from '@/app/actions/assessment-actions';

export default async function StudentAssessmentsPage() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return <div>Não autorizado</div>;
  }

  const history = await getStudentPhysicalHistory(user.id);

  return (
    <div className="brutalist-container">
      <h1>Minha Evolução Física</h1>
      
      {history && history.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {history.map((entry: any) => (
            <div key={entry.id} className="brutalist-card">
              <h3>Avaliação em {new Date(entry.created_at).toLocaleDateString('pt-BR')}</h3>
              <p><strong>Peso:</strong> {entry.weight_kg} kg</p>
              
              <details>
                <summary style={{ cursor: 'pointer', fontWeight: 'bold', borderBottom: '2px solid black', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>
                  Ver Medidas Completas
                </summary>
                <div style={{ padding: '0.5rem' }}>
                  <h4>Circunferências (cm)</h4>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {entry.neck_cm && <li>Pescoço: {entry.neck_cm}</li>}
                    {entry.chest_cm && <li>Tórax: {entry.chest_cm}</li>}
                    {entry.waist_cm && <li>Cintura: {entry.waist_cm}</li>}
                    {entry.abdomen_cm && <li>Abdômen: {entry.abdomen_cm}</li>}
                    {entry.hip_cm && <li>Quadril: {entry.hip_cm}</li>}
                    <li>Braço: D {entry.biceps_r_cm || '-'} / E {entry.biceps_l_cm || '-'}</li>
                    <li>Coxa: D {entry.thigh_r_cm || '-'} / E {entry.thigh_l_cm || '-'}</li>
                    <li>Panturrilha: D {entry.calf_r_cm || '-'} / E {entry.calf_l_cm || '-'}</li>
                  </ul>
                  
                  <h4>Dobras Cutâneas (mm)</h4>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {entry.skinfold_chest_mm && <li>Peitoral: {entry.skinfold_chest_mm}</li>}
                    {entry.skinfold_triceps_mm && <li>Tricipital: {entry.skinfold_triceps_mm}</li>}
                    {entry.skinfold_abdominal_mm && <li>Abdominal: {entry.skinfold_abdominal_mm}</li>}
                    {/* Add others as needed */}
                  </ul>
                </div>
              </details>
            </div>
          ))}
        </div>
      ) : (
        <div className="brutalist-card">
          <p>Você ainda não possui avaliações físicas registradas. Fale com seu treinador!</p>
        </div>
      )}
    </div>
  );
}
