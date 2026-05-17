'use client';

import React, { useState } from 'react';
import { BrutalistInput } from '@/components/ui/BrutalistInput';
import { BrutalistButton } from '@/components/ui/BrutalistButton';
import { savePhysicalMetrics } from '@/app/actions/assessment-actions';

interface AssessmentFormProps {
  studentId: string;
}

export default function AssessmentForm({ studentId }: AssessmentFormProps) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    const formData = new FormData(event.currentTarget);
    const data: Record<string, unknown> = {
      student_id: studentId,
      weight_kg: Number(formData.get('weight_kg')),
    };

    // Optional fields
    const optionalFields = [
      'neck_cm', 'chest_cm', 'waist_cm', 'abdomen_cm', 'hip_cm',
      'biceps_r_cm', 'biceps_l_cm', 'thigh_r_cm', 'thigh_l_cm', 'calf_r_cm', 'calf_l_cm',
      'skinfold_chest_mm', 'skinfold_axillary_mm', 'skinfold_triceps_mm',
      'skinfold_subscapular_mm', 'skinfold_abdominal_mm', 'skinfold_suprailiac_mm', 'skinfold_thigh_mm'
    ];

    optionalFields.forEach(field => {
      const val = formData.get(field);
      if (val && val !== '') {
        data[field] = Number(val);
      }
    });

    try {
      await savePhysicalMetrics(data);
      setMessage({ type: 'success', text: 'Avaliação salva com sucesso!' });
      (event.target as HTMLFormElement).reset();
    } catch (error: unknown) {
      const errMsg = error instanceof Error ? error.message : 'Erro ao salvar avaliação.';
      setMessage({ type: 'error', text: errMsg });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="brutalist-card">
      <h2>Nova Avaliação Física</h2>
      
      <section>
        <h3>Básico</h3>
        <BrutalistInput label="Peso (kg)*" name="weight_kg" type="number" step="0.1" required />
      </section>

      <section>
        <h3>Circunferências (cm)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <BrutalistInput label="Pescoço" name="neck_cm" type="number" step="0.1" />
          <BrutalistInput label="Tórax" name="chest_cm" type="number" step="0.1" />
          <BrutalistInput label="Cintura" name="waist_cm" type="number" step="0.1" />
          <BrutalistInput label="Abdômen" name="abdomen_cm" type="number" step="0.1" />
          <BrutalistInput label="Quadril" name="hip_cm" type="number" step="0.1" />
          <BrutalistInput label="Braço D" name="biceps_r_cm" type="number" step="0.1" />
          <BrutalistInput label="Braço E" name="biceps_l_cm" type="number" step="0.1" />
          <BrutalistInput label="Coxa D" name="thigh_r_cm" type="number" step="0.1" />
          <BrutalistInput label="Coxa E" name="thigh_l_cm" type="number" step="0.1" />
          <BrutalistInput label="Panturrilha D" name="calf_r_cm" type="number" step="0.1" />
          <BrutalistInput label="Panturrilha E" name="calf_l_cm" type="number" step="0.1" />
        </div>
      </section>

      <section>
        <h3>Dobras Cutâneas (mm)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <BrutalistInput label="Peitoral" name="skinfold_chest_mm" type="number" step="0.1" />
          <BrutalistInput label="Axilar Média" name="skinfold_axillary_mm" type="number" step="0.1" />
          <BrutalistInput label="Tricipital" name="skinfold_triceps_mm" type="number" step="0.1" />
          <BrutalistInput label="Subescapular" name="skinfold_subscapular_mm" type="number" step="0.1" />
          <BrutalistInput label="Abdominal" name="skinfold_abdominal_mm" type="number" step="0.1" />
          <BrutalistInput label="Supra-ilíaca" name="skinfold_suprailiac_mm" type="number" step="0.1" />
          <BrutalistInput label="Coxa" name="skinfold_thigh_mm" type="number" step="0.1" />
        </div>
      </section>

      {message && (
        <p className={message.type === 'success' ? 'success-text' : 'error-text'}>
          {message.text}
        </p>
      )}

      <BrutalistButton type="submit" disabled={loading}>
        {loading ? 'Salvando...' : 'Salvar Avaliação'}
      </BrutalistButton>
    </form>
  );
}
