import { createServerClient } from '@/lib/supabase/supabase-server';
import { getStudentPhysicalHistory } from '@/app/actions/assessment-actions';
import { EvolutionChart } from '@/components/ui/EvolutionChart';
import { formatMetricsForCharts } from '@/lib/utils/chart-utils';
import { redirect } from 'next/navigation';
import type { PhysicalMetrics } from '@/lib/types';

export default async function StudentAssessmentsPage() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const history = await getStudentPhysicalHistory(user.id);
  const chartData = history ? formatMetricsForCharts(history) : [];

  return (
    <div className="brutalist-container">
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>MINHA EVOLUÇÃO FÍSICA</h1>
      
      {history && history.length > 0 ? (
        <>
          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', background: '#000', color: '#fff', display: 'inline-block', padding: '0 0.5rem' }}>VISÃO GERAL</h2>
            <div style={{ display: 'grid', gap: '2rem' }}>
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

          <section>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', background: '#000', color: '#fff', display: 'inline-block', padding: '0 0.5rem' }}>HISTÓRICO DETALHADO</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {history.map((entry: PhysicalMetrics) => (
                <div key={entry.id} className="card">
                  <h3>Avaliação em {entry.created_at ? new Date(entry.created_at).toLocaleDateString('pt-BR') : 'Data não disponível'}</h3>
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
                      </ul>
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : (
        <div className="card">
          <p>Você ainda não possui avaliações físicas registradas. Fale com seu treinador!</p>
        </div>
      )}
    </div>
  );
}
