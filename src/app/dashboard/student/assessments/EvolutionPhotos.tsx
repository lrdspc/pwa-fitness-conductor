'use client';

import { useState } from 'react';
import { BrutalistButton } from '@/components/ui/BrutalistButton';
import { Camera, Plus } from 'lucide-react';

interface Photo {
  id: string;
  photo_url: string;
  label: string;
  created_at: string;
}

export function EvolutionPhotos({ initialPhotos = [] }: { initialPhotos?: Photo[] }) {
  const [photos, setPhotos] = useState<Photo[]>(initialPhotos);

  return (
    <section style={{ marginTop: '3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.5rem', background: '#000', color: '#fff', display: 'inline-block', padding: '0 0.5rem' }}>FOTOS DE EVOLUÇÃO</h2>
        <BrutalistButton style={{ padding: '0.5rem 1rem' }} variant="accent">
          <Plus size={18} style={{ marginRight: '0.5rem' }} /> ADICIONAR
        </BrutalistButton>
      </div>

      {photos.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
          {photos.map((photo) => (
            <div key={photo.id} className="card" style={{ padding: '0.5rem' }}>
              <div style={{ aspectRatio: '3/4', background: '#eee', marginBottom: '0.5rem', border: '2px solid black', overflow: 'hidden' }}>
                <img src={photo.photo_url} alt={photo.label} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge" style={{ fontSize: '0.7rem' }}>{photo.label}</span>
                <span style={{ fontSize: '0.7rem', fontWeight: 'bold' }}>{new Date(photo.created_at).toLocaleDateString('pt-BR')}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <Camera size={48} style={{ marginBottom: '1rem', opacity: 0.3 }} />
          <p>Nenhuma foto registrada. Comece a documentar sua jornada!</p>
        </div>
      )}
    </section>
  );
}
