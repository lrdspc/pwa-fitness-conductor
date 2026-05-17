'use client';

import { useState, useEffect } from 'react';
import { BrutalistButton } from '@/components/ui/BrutalistButton';
import { getStudentPhotos, createProgressPhoto } from '@/app/actions/photo-actions';
import type { ProgressPhoto } from '@/lib/types';

export default function StudentPhotosPage() {
  const [photos, setPhotos] = useState<ProgressPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const [compareMode, setCompareMode] = useState(false);
  const [compareFrom, setCompareFrom] = useState<string | null>(null);
  const [showUpload, setShowUpload] = useState(false);
  const [uploadUrl, setUploadUrl] = useState('');
  const [uploadCategory, setUploadCategory] = useState<'front' | 'back' | 'side'>('front');
  const [uploadNotes, setUploadNotes] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadPhotos();
  }, []);

  const loadPhotos = async () => {
    try {
      const { createClient } = await import('@/lib/supabase/supabase');
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const data = await getStudentPhotos(user.id);
        setPhotos(data || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async () => {
    if (!uploadUrl.trim()) return;
    setUploading(true);
    try {
      const { createClient } = await import('@/lib/supabase/supabase');
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Não autorizado');

      await createProgressPhoto({
        student_id: user.id,
        photo_url: uploadUrl,
        category: uploadCategory,
        notes: uploadNotes || undefined,
      });

      setUploadUrl('');
      setUploadNotes('');
      setShowUpload(false);
      await loadPhotos();
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Erro ao adicionar foto');
    } finally {
      setUploading(false);
    }
  };

  const filtered = filter === 'all' ? photos : photos.filter(p => p.category === filter);

  const handleCompare = (id: string) => {
    if (!compareFrom) {
      setCompareFrom(id);
    } else {
      setCompareFrom(null);
    }
  };

  const comparePhoto1 = compareFrom ? photos.find(p => p.id === compareFrom) : null;
  const comparePhoto2 = compareFrom && compareMode ? filtered.find(p => p.id !== compareFrom) : null;

  if (loading) return <div className="card">Carregando...</div>;

  return (
    <div className="brutalist-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h1 style={{ fontSize: '2.5rem', margin: 0 }}>FOTOS DE EVOLUÇÃO</h1>
        <BrutalistButton onClick={() => setShowUpload(!showUpload)} variant="primary" style={{ width: 'auto' }}>
          {showUpload ? 'CANCELAR' : '+ ADICIONAR FOTO'}
        </BrutalistButton>
      </div>

      {showUpload && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>ADICIONAR FOTO</h3>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label>URL DA FOTO</label>
            <input
              type="url"
              value={uploadUrl}
              onChange={(e) => setUploadUrl(e.target.value)}
              placeholder="https://..."
              style={{ width: '100%', padding: '0.75rem', border: '3px solid black', fontSize: '1rem', fontFamily: 'inherit' }}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div className="form-group">
              <label>CATEGORIA</label>
              <select
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value as 'front' | 'back' | 'side')}
                style={{ width: '100%', padding: '0.75rem', border: '3px solid black', fontSize: '1rem', fontFamily: 'inherit' }}
              >
                <option value="front">Frente</option>
                <option value="back">Costas</option>
                <option value="side">Lado</option>
              </select>
            </div>
            <div className="form-group">
              <label>OBSERVAÇÕES</label>
              <input
                type="text"
                value={uploadNotes}
                onChange={(e) => setUploadNotes(e.target.value)}
                placeholder="Opcional"
                style={{ width: '100%', padding: '0.75rem', border: '3px solid black', fontSize: '1rem', fontFamily: 'inherit' }}
              />
            </div>
          </div>
          <BrutalistButton onClick={handleUpload} disabled={uploading || !uploadUrl.trim()} variant="primary">
            {uploading ? 'SALVANDO...' : 'SALVAR FOTO'}
          </BrutalistButton>
        </div>
      )}

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {['all', 'front', 'back', 'side'].map(f => (
          <BrutalistButton
            key={f}
            onClick={() => setFilter(f)}
            variant={filter === f ? 'primary' : 'secondary'}
            style={{ width: 'auto', padding: '0.5rem 1rem', fontSize: '0.75rem' }}
          >
            {f === 'all' ? 'TODAS' : f === 'front' ? 'FRENTE' : f === 'back' ? 'COSTAS' : 'LADO'}
          </BrutalistButton>
        ))}
      </div>

      {compareMode && comparePhoto1 && comparePhoto2 && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>COMPARAÇÃO</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <img src={comparePhoto1.photo_url} alt="Antes" style={{ width: '100%', border: '3px solid #000' }} />
              <p style={{ textAlign: 'center', fontSize: '0.75rem', marginTop: '0.5rem' }}>
                {new Date(comparePhoto1.created_at).toLocaleDateString('pt-BR')} - {comparePhoto1.category}
              </p>
            </div>
            <div>
              <img src={comparePhoto2.photo_url} alt="Depois" style={{ width: '100%', border: '3px solid #000' }} />
              <p style={{ textAlign: 'center', fontSize: '0.75rem', marginTop: '0.5rem' }}>
                {new Date(comparePhoto2.created_at).toLocaleDateString('pt-BR')} - {comparePhoto2.category}
              </p>
            </div>
          </div>
        </div>
      )}

      {filtered.length > 0 ? (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
            <BrutalistButton
              onClick={() => { setCompareMode(!compareMode); setCompareFrom(null); }}
              variant={compareMode ? 'primary' : 'secondary'}
              style={{ width: 'auto', padding: '0.5rem 1rem', fontSize: '0.75rem' }}
            >
              {compareMode ? 'SAIR COMPARAÇÃO' : 'MODO COMPARAÇÃO'}
            </BrutalistButton>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {filtered.map(photo => (
              <div key={photo.id} className="card" style={{ padding: 0 }}>
                <img src={photo.photo_url} alt={photo.category} style={{ width: '100%', display: 'block' }} />
                <div style={{ padding: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{
                        background: '#000',
                        color: '#fff',
                        padding: '0.125rem 0.5rem',
                        fontSize: '0.75rem',
                        fontWeight: 'bold',
                      }}>
                        {photo.category === 'front' ? 'FRENTE' : photo.category === 'back' ? 'COSTAS' : 'LADO'}
                      </span>
                      <p style={{ margin: '0.5rem 0 0', fontSize: '0.75rem', color: '#666' }}>
                        {new Date(photo.created_at).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {compareMode && (
                        <BrutalistButton
                          onClick={() => handleCompare(photo.id)}
                          variant={compareFrom === photo.id ? 'primary' : 'secondary'}
                          style={{ width: 'auto', padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                        >
                          SELECIONAR
                        </BrutalistButton>
                      )}
                    </div>
                  </div>
                  {photo.notes && <p style={{ margin: '0.5rem 0 0', fontSize: '0.75rem' }}>{photo.notes}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="card">
          <p>Nenhuma foto de evolução registrada ainda.</p>
        </div>
      )}
    </div>
  );
}
