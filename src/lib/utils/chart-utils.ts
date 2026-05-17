import { PhysicalMetrics } from '@/lib/types';

function isValidDate(d: string | undefined): boolean {
  if (!d) return false;
  const date = new Date(d);
  return !isNaN(date.getTime());
}

export function formatMetricsForCharts(metrics: PhysicalMetrics[]) {
  return [...metrics]
    .filter(m => isValidDate(m.created_at))
    .sort((a, b) => new Date(a.created_at!).getTime() - new Date(b.created_at!).getTime())
    .map(m => ({
      date: m.created_at ? new Date(m.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) : '',
      'Peso (kg)': m.weight_kg,
      'Cintura (cm)': m.waist_cm,
      'Abdômen (cm)': m.abdomen_cm,
      'Peitoral (cm)': m.chest_cm,
      'Bíceps D (cm)': m.biceps_r_cm,
      'Bíceps E (cm)': m.biceps_l_cm,
      'Coxa D (cm)': m.thigh_r_cm,
      'Coxa E (cm)': m.thigh_l_cm,
      fullDate: m.created_at ? new Date(m.created_at).toLocaleDateString('pt-BR') : '',
    }));
}

export function formatStrengthForCharts(logs: { timestamp: string; weight: number | string; reps: number | string; rpe?: number | null }[]) {
  return [...logs]
    .filter(l => isValidDate(l.timestamp))
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
    .map(l => ({
      date: new Date(l.timestamp).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
      'Carga (kg)': Number(l.weight),
      'Reps': Number(l.reps),
      'Volume': Number(l.weight) * Number(l.reps),
      'RPE': l.rpe ? Number(l.rpe) : null,
      fullDate: new Date(l.timestamp).toLocaleDateString('pt-BR'),
    }));
}
