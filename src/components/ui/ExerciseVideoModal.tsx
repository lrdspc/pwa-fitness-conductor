'use client';
import { useEffect } from 'react';
import { BrutalistButton } from './BrutalistButton';

const YOUTUBE_REGEX = /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|embed\/)|youtu\.be\/)/;

function getEmbedUrl(url: string): string | null {
  if (!url || !YOUTUBE_REGEX.test(url)) {
    return null;
  }
  if (url.includes('youtube.com/watch?v=')) {
    return url.replace('watch?v=', 'embed/');
  }
  if (url.includes('youtu.be/')) {
    return url.replace('youtu.be/', 'youtube.com/embed/');
  }
  return url;
}

export function ExerciseVideoModal({
  videoUrl,
  onClose
}: {
  videoUrl: string;
  onClose: () => void;
}) {
  const embedUrl = getEmbedUrl(videoUrl);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!embedUrl) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Vídeo do exercício"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '1rem'
        }}
        onClick={onClose}
      >
        <div className="card" style={{ maxWidth: '400px', width: '100%', background: '#fff', padding: '1.5rem', textAlign: 'center' }}>
          <p>URL de vídeo inválido. Apenas YouTube é suportado.</p>
          <BrutalistButton onClick={onClose} variant="primary" style={{ width: '100%' }}>FECHAR</BrutalistButton>
        </div>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Vídeo do exercício"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '1rem'
      }}
      onClick={onClose}
    >
      <div className="card" style={{
        maxWidth: '600px',
        width: '100%',
        background: '#fff',
        padding: '1rem',
        position: 'relative'
      }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, marginBottom: '1rem', border: '4px solid black' }}>
          <iframe
            src={embedUrl}
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title="Vídeo do exercício"
          ></iframe>
        </div>
        <BrutalistButton onClick={onClose} variant="primary" style={{ width: '100%' }}>
          FECHAR
        </BrutalistButton>
      </div>
    </div>
  );
}
