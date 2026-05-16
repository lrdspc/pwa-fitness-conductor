'use client';
import { useState } from 'react';
import { BrutalistButton } from '@/components/ui/BrutalistButton';
import { BrutalistInput } from '@/components/ui/BrutalistInput';
import { inviteStudent } from '@/app/actions/invite-student';
import { createAssessment } from '@/app/actions/assessment-actions';

export default function OnboardingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', email: '', objective: '', experience_level: 'Beginner', limitations: '', weight: 0, height: 0
  });

  const handleSubmit = async () => {
    // 1. Convida o aluno
    const student = await inviteStudent({ name: formData.name, email: formData.email });
    // 2. Cria a anamnese
    await createAssessment({
      student_id: student.id,
      objective: formData.objective,
      experience_level: formData.experience_level,
      limitations: formData.limitations,
      weight: formData.weight,
      height: formData.height
    });
    alert('Aluno cadastrado e anamnese enviada!');
  };

  return (
    <div className="card">
      {step === 1 && (
        <>
          <h2>Passo 1: Dados do Aluno</h2>
          <BrutalistInput label="Nome" onChange={(e: any) => setFormData({...formData, name: e.target.value})} />
          <BrutalistInput label="Email" type="email" onChange={(e: any) => setFormData({...formData, email: e.target.value})} />
          <BrutalistButton onClick={() => setStep(2)}>Próximo</BrutalistButton>
        </>
      )}
      {step === 2 && (
        <>
          <h2>Passo 2: Anamnese</h2>
          <BrutalistInput label="Objetivo" onChange={(e: any) => setFormData({...formData, objective: e.target.value})} />
          <BrutalistInput label="Peso (kg)" type="number" onChange={(e: any) => setFormData({...formData, weight: parseFloat(e.target.value)})} />
          <BrutalistButton onClick={handleSubmit}>Finalizar Cadastro</BrutalistButton>
        </>
      )}
    </div>
  );
}
