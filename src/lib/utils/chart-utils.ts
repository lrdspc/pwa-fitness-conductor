import { PhysicalMetrics } from '@/lib/types';

/**
 * Formats physical metrics history for Recharts.
 */
export function formatMetricsForCharts(metrics: PhysicalMetrics[]) {
  return [...metrics]
    .sort((a, b) => new Date(a.created_at || '').getTime() - new Date(b.created_at || '').getTime())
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
