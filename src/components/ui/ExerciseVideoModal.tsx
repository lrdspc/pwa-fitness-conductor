'use client';
import React from 'react';
import { BrutalistButton } from './BrutalistButton';

export function ExerciseVideoModal({ 
  videoUrl, 
  onClose 
}: { 
  videoUrl: string; 
  onClose: () => void;
}) {
  // Convert standard YouTube link to embed link if necessary
  const getEmbedUrl = (url: string) => {
    if (url.includes('youtube.com/watch?v=')) {
      return url.replace('watch?v=', 'embed/');
    }
    if (url.includes('youtu.be/')) {
      return url.replace('youtu.be/', 'youtube.com/embed/');
    }
    return url;
  };

  return (
    <div style={{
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
    }}>
      <div className="card" style={{ 
        maxWidth: '600px', 
        width: '100%', 
        background: '#fff', 
        padding: '1rem',
        position: 'relative'
      }}>
        <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, marginBottom: '1rem', border: '4px solid black' }}>
          <iframe
            src={getEmbedUrl(videoUrl)}
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <BrutalistButton onClick={onClose} variant="primary" style={{ width: '100%' }}>
          FECHAR
        </BrutalistButton>
      </div>
    </div>
  );
}
