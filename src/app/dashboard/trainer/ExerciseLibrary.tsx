'use client';
import React from 'react';
import { ExerciseMetadata } from '@/lib/types';

export function ExerciseLibrary({ exercises }: { exercises: ExerciseMetadata[] }) {
  return (
    <div className="card">
      <h2 style={{ marginBottom: '1.5rem' }}>BIBLIOTECA DE EXERCÍCIOS</h2>
      <div className="dashboard-grid">
        {exercises.map((ex) => (
          <div key={ex.id} className="card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {ex.thumbnail_url ? (
              <img 
                src={ex.thumbnail_url} 
                alt={ex.name} 
                style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', border: '3px solid black' }} 
              />
            ) : (
              <div style={{ width: '100%', aspectRatio: '1/1', background: '#eee', border: '3px dashed black', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                SEM MÍDIA
              </div>
            )}
            <h4 style={{ margin: '0.5rem 0 0 0', textTransform: 'uppercase' }}>{ex.name}</h4>
            {ex.video_url && (
              <span style={{ fontSize: '0.75rem', color: '#666' }}>[VÍDEO DISPONÍVEL]</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
