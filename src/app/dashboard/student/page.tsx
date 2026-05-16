import { createServerClient } from '@/lib/supabase/supabase-server';
import { BrutalistCard } from '@/components/ui/BrutalistCard';

export default async function StudentDashboard() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  const { data: assessment } = await supabase
    .from('assessments')
    .select('*')
    .eq('student_id', user?.id)
    .single();

  return (
    <div className="dashboard-grid">
      <BrutalistCard>
        <h2>Seu Perfil & Objetivos</h2>
        {assessment ? (
          <div>
            <p><strong>Objetivo:</strong> {assessment.objective}</p>
            <p><strong>Nível:</strong> {assessment.experience_level}</p>
            <p><strong>Peso/Altura:</strong> {assessment.weight}kg / {assessment.height}cm</p>
          </div>
        ) : (
          <p>Nenhuma anamnese registrada ainda.</p>
        )}
      </BrutalistCard>
    </div>
  );
}
