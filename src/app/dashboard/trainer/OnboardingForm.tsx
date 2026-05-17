'use client';
import { useState } from 'react';
import { BrutalistButton } from '@/components/ui/BrutalistButton';
import { BrutalistInput } from '@/components/ui/BrutalistInput';
import { inviteStudent } from '@/app/actions/invite-student';
import { createAssessment } from '@/app/actions/assessment-actions';

export default function OnboardingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    objective: '',
    experience_level: '',
    limitations: '',
    weight: '',
    height: ''
  });

  const handleSubmit = async () => {
    const weight = parseFloat(formData.weight);
    const height = parseFloat(formData.height);

    if (!formData.name || !formData.email || !formData.objective) {
      alert('Preencha todos os campos obrigatórios.');
      return;
    }

    if (isNaN(weight) || weight <= 0) {
      alert('Informe um peso válido.');
      return;
    }

    if (isNaN(height) || height <= 0) {
      alert('Informe uma altura válida.');
      return;
    }

    if (!formData.experience_level) {
      alert('Informe o nível de experiência.');
      return;
    }

    const response = await inviteStudent({ name: formData.name, email: formData.email });

    if (!response.success || !response.userId) {
      alert(`Erro ao convidar aluno: ${response.message}`);
      return;
    }

    try {
      await createAssessment({
        student_id: response.userId,
        objective: formData.objective,
        experience_level: formData.experience_level,
        limitations: formData.limitations || undefined,
        weight,
        height,
      });
      alert('Aluno cadastrado e anamnese enviada!');
      setFormData({ name: '', email: '', objective: '', experience_level: '', limitations: '', weight: '', height: '' });
      setStep(1);
    } catch (error) {
      console.error('Assessment Error:', error);
      alert('Aluno convidado, mas erro ao criar anamnese.');
    }
  };

  return (
    <div className="card">
      {step === 1 && (
        <>
          <h2>Passo 1: Dados do Aluno</h2>
          <BrutalistInput 
            label="Nome" 
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, name: e.target.value})} 
          />
          <BrutalistInput 
            label="Email" 
            type="email" 
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, email: e.target.value})} 
          />
          <BrutalistButton onClick={() => setStep(2)}>Próximo</BrutalistButton>
        </>
      )}
      {step === 2 && (
        <>
          <h2>Passo 2: Anamnese</h2>
          <BrutalistInput
            label="Objetivo"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, objective: e.target.value})}
          />
          <BrutalistInput
            label="Nível de Experiência"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, experience_level: e.target.value})}
          />
          <BrutalistInput
            label="Peso (kg)"
            type="number"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, weight: e.target.value})}
          />
          <BrutalistInput
            label="Altura (cm)"
            type="number"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, height: e.target.value})}
          />
          <BrutalistButton onClick={handleSubmit}>Finalizar Cadastro</BrutalistButton>
        </>
      )}
    </div>
  );
}
