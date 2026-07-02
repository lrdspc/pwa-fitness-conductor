'use client';
import React, { useState } from 'react';
import { ExerciseMetadata } from '@/lib/types';
import { updateExerciseMedia } from '@/app/actions/exercise-actions';
import { BrutalistButton } from '@/components/ui/BrutalistButton';

export function ExerciseLibrary({ exercises }: { exercises: ExerciseMetadata[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="card">
      <h2 style={{ marginBottom: '1.5rem' }}>BIBLIOTECA DE EXERCÍCIOS</h2>
      <div className="dashboard-grid">
        {exercises.map((ex) => (
          <div key={ex.id} className="card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {ex.thumbnail_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img 
                src={ex.thumbnail_url} 
                alt={ex.name} 
                style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', border: '3px solid black' }} 
              />
            ) : (
              <div style={{ width: '100%', aspectRatio: '1/1', background: '#eee', border: '3px dashed black', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                SEM MÍDIA
              </div>
            )}
            
            <h4 style={{ margin: '0.5rem 0 0 0', textTransform: 'uppercase' }}>{ex.name}</h4>
            
            {ex.video_url && (
              <span style={{ fontSize: '0.75rem', color: '#666', fontWeight: 'bold' }}>[VÍDEO DISPONÍVEL]</span>
            )}

            {editingId === ex.id ? (
              <form action={async (formData) => {
                await updateExerciseMedia(formData);
                setEditingId(null);
              }} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem', borderTop: '2px dashed #000', paddingTop: '1rem' }}>
                <input type="hidden" name="exercise_id" value={ex.id} />
                
                <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                  <label style={{ fontSize: '0.75rem' }}>URL DO VÍDEO (Ex: YouTube)</label>
                  <input type="url" name="video_url" defaultValue={ex.video_url || ''} placeholder="https://..." style={{ padding: '0.5rem', fontSize: '0.875rem' }} />
                </div>
                
                <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                  <label style={{ fontSize: '0.75rem' }}>URL DA THUMBNAIL (Imagem)</label>
                  <input type="url" name="thumbnail_url" defaultValue={ex.thumbnail_url || ''} placeholder="https://..." style={{ padding: '0.5rem', fontSize: '0.875rem' }} />
                </div>
                
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <BrutalistButton type="submit" style={{ flex: 1, padding: '0.5rem', fontSize: '0.75rem' }} aria-label={`SALVAR mídia de ${ex.name}`}>SALVAR</BrutalistButton>
                  <BrutalistButton type="button" variant="secondary" onClick={() => setEditingId(null)} style={{ flex: 1, padding: '0.5rem', fontSize: '0.75rem' }} aria-label={`CANCELAR edição de ${ex.name}`}>CANCELAR</BrutalistButton>
                </div>
              </form>
            ) : (
              <BrutalistButton 
                onClick={() => setEditingId(ex.id)} 
                variant="secondary" 
                style={{ marginTop: '0.5rem', padding: '0.5rem', fontSize: '0.75rem' }}
                aria-label={`EDITAR MÍDIA de ${ex.name}`}
              >
                EDITAR MÍDIA
              </BrutalistButton>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
