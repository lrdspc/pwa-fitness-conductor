'use client';

import { useState, useEffect } from 'react';
import { BrutalistButton } from '@/components/ui/BrutalistButton';
import { getTrainerTemplates, createTemplate, addExerciseToTemplate, deleteTemplate, applyTemplateToStudent } from '@/app/actions/template-actions';
import type { WorkoutTemplate } from '@/lib/types';

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<WorkoutTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showApply, setShowApply] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [exercises, setExercises] = useState<{ exercise_id: string; sets: number; reps: string; weight_kg: number; rest_seconds: number }[]>([]);
  const [students, setStudents] = useState<{ id: string; full_name: string }[]>([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadTemplates();
    loadStudents();
  }, []);

  const loadTemplates = async () => {
    try {
      const data = await getTrainerTemplates();
      setTemplates(data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const loadStudents = async () => {
    try {
      const { createClient } = await import('@/lib/supabase/supabase');
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from('profiles')
          .select('id, full_name')
          .eq('role', 'student')
          .eq('trainer_id', user.id);
        setStudents(data || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const addExercise = () => {
    setExercises([...exercises, { exercise_id: '', sets: 3, reps: '10', weight_kg: 0, rest_seconds: 60 }]);
  };

  const updateExercise = (index: number, field: string, value: string | number) => {
    const updated = [...exercises];
    (updated[index] as Record<string, unknown>)[field] = value;
    setExercises(updated);
  };

  const removeExercise = (index: number) => {
    setExercises(exercises.filter((_, i) => i !== index));
  };

  const handleCreate = async () => {
    if (!title.trim()) return;
    setSaving(true);
    try {
      const template = await createTemplate({ title, description });
      for (let i = 0; i < exercises.length; i++) {
        await addExerciseToTemplate({
          ...exercises[i],
          template_id: template.id,
          order_index: i,
        });
      }
      setTitle('');
      setDescription('');
      setExercises([]);
      setShowForm(false);
      await loadTemplates();
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Erro ao criar template');
    } finally {
      setSaving(false);
    }
  };

  const handleApply = async () => {
    if (!showApply || !selectedStudent) return;
    try {
      await applyTemplateToStudent(showApply, selectedStudent);
      alert('Treino aplicado com sucesso!');
      setShowApply(null);
      setSelectedStudent('');
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Erro ao aplicar template');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Excluir este template?')) return;
    try {
      await deleteTemplate(id);
      await loadTemplates();
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Erro ao excluir');
    }
  };

  if (loading) return <div className="card">Carregando...</div>;

  return (
    <div className="brutalist-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', margin: 0 }}>TEMPLATES DE TREINO</h1>
        <BrutalistButton onClick={() => setShowForm(!showForm)} variant="primary" style={{ width: 'auto' }}>
          {showForm ? 'CANCELAR' : '+ NOVO TEMPLATE'}
        </BrutalistButton>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>CRIAR TEMPLATE</h2>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label>TÍTULO</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Treino A - Peito e Tríceps"
              style={{ width: '100%', padding: '0.75rem', border: '3px solid black', fontSize: '1rem', fontFamily: 'inherit' }}
            />
          </div>
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label>DESCRIÇÃO</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descrição opcional"
              style={{ width: '100%', padding: '0.75rem', border: '3px solid black', fontSize: '1rem', fontFamily: 'inherit' }}
            />
          </div>

          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>EXERCÍCIOS</h3>
          {exercises.map((ex, i) => (
            <div key={i} style={{ background: '#f5f5f5', padding: '1rem', marginBottom: '1rem', border: '2px solid #000' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: 'bold' }}>Exercício {i + 1}</span>
                <BrutalistButton onClick={() => removeExercise(i)} variant="secondary" style={{ width: 'auto', padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>
                  REMOVER
                </BrutalistButton>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: '0.5rem' }}>
                <div className="form-group">
                  <label>EXERCÍCIO</label>
                  <select
                    value={ex.exercise_id}
                    onChange={(e) => updateExercise(i, 'exercise_id', e.target.value)}
                    style={{ width: '100%', padding: '0.5rem', border: '2px solid black', fontSize: '0.875rem', fontFamily: 'inherit' }}
                  >
                    <option value="">Selecionar</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>SÉRIES</label>
                  <input type="number" value={ex.sets} onChange={(e) => updateExercise(i, 'sets', parseInt(e.target.value))} min="1" style={{ width: '100%', padding: '0.5rem', border: '2px solid black', fontSize: '0.875rem', fontFamily: 'inherit' }} />
                </div>
                <div className="form-group">
                  <label>REPS</label>
                  <input type="text" value={ex.reps} onChange={(e) => updateExercise(i, 'reps', e.target.value)} style={{ width: '100%', padding: '0.5rem', border: '2px solid black', fontSize: '0.875rem', fontFamily: 'inherit' }} />
                </div>
                <div className="form-group">
                  <label>CARGA</label>
                  <input type="number" value={ex.weight_kg} onChange={(e) => updateExercise(i, 'weight_kg', parseFloat(e.target.value))} min="0" step="0.5" style={{ width: '100%', padding: '0.5rem', border: '2px solid black', fontSize: '0.875rem', fontFamily: 'inherit' }} />
                </div>
                <div className="form-group">
                  <label>DESCANSO (s)</label>
                  <input type="number" value={ex.rest_seconds} onChange={(e) => updateExercise(i, 'rest_seconds', parseInt(e.target.value))} min="0" style={{ width: '100%', padding: '0.5rem', border: '2px solid black', fontSize: '0.875rem', fontFamily: 'inherit' }} />
                </div>
              </div>
            </div>
          ))}

          <BrutalistButton onClick={addExercise} variant="secondary" style={{ marginBottom: '1.5rem' }}>
            + ADICIONAR EXERCÍCIO
          </BrutalistButton>

          <BrutalistButton onClick={handleCreate} disabled={saving || !title.trim()} variant="primary">
            {saving ? 'SALVANDO...' : 'SALVAR TEMPLATE'}
          </BrutalistButton>
        </div>
      )}

      {showApply && (
        <div className="card" style={{ marginBottom: '2rem', background: '#f0fff0' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>APLICAR TEMPLATE A ALUNO</h3>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label>SELECIONAR ALUNO</label>
            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              style={{ width: '100%', padding: '0.75rem', border: '3px solid black', fontSize: '1rem', fontFamily: 'inherit' }}
            >
              <option value="">Escolha um aluno</option>
              {students.map(s => (
                <option key={s.id} value={s.id}>{s.full_name}</option>
              ))}
            </select>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <BrutalistButton onClick={handleApply} disabled={!selectedStudent} variant="primary">
              APLICAR
            </BrutalistButton>
            <BrutalistButton onClick={() => { setShowApply(null); setSelectedStudent(''); }} variant="secondary">
              CANCELAR
            </BrutalistButton>
          </div>
        </div>
      )}

      {templates.length > 0 ? (
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {templates.map(template => (
            <div key={template.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{template.title}</h3>
                  {template.description && <p style={{ margin: '0.5rem 0 0', fontSize: '0.875rem', color: '#666' }}>{template.description}</p>}
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.75rem' }}>
                    {template.template_exercises?.length || 0} exercício{(template.template_exercises?.length || 0) !== 1 ? 's' : ''}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <BrutalistButton onClick={() => setShowApply(template.id)} variant="primary" style={{ width: 'auto', padding: '0.5rem 1rem', fontSize: '0.75rem' }}>
                    APLICAR
                  </BrutalistButton>
                  <BrutalistButton onClick={() => handleDelete(template.id)} variant="secondary" style={{ width: 'auto', padding: '0.5rem 1rem', fontSize: '0.75rem' }}>
                    EXCLUIR
                  </BrutalistButton>
                </div>
              </div>
              {template.template_exercises && template.template_exercises.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {template.template_exercises.map((te, i) => (
                    <span key={te.id} style={{ background: '#000', color: '#fff', padding: '0.25rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold' }}>
                      {i + 1}. {te.exercises?.name || 'Exercício'} ({te.sets}x{te.reps})
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="card">
          <p>Nenhum template criado ainda. Crie seu primeiro template para agilizar a criação de treinos!</p>
        </div>
      )}
    </div>
  );
}
