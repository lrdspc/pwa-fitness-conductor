'use client';

import { useState, useEffect } from 'react';
import { BrutalistButton } from './BrutalistButton';
import { saveSubscription } from '@/app/actions/notification-actions';

export function NotificationPrompt() {
  const [isSupported, setIsSupported] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      setIsSupported(true);
      checkSubscription();
    }
  }, []);

  async function checkSubscription() {
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.getSubscription();
    setIsSubscribed(!!subscription);
  }

  async function subscribe() {
    setLoading(true);
    try {
      const registration = await navigator.serviceWorker.ready;
      
      // Request permission
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        throw new Error('Permissão negada');
      }

      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
      });

      const res = await saveSubscription(subscription.toJSON());
      if (res.success) {
        setIsSubscribed(true);
        alert('Notificações ativadas com sucesso!');
      } else {
        throw new Error(res.error);
      }
    } catch (error) {
      console.error('Erro ao subscrever:', error);
      alert('Erro ao ativar notificações. Verifique as permissões do seu navegador.');
    } finally {
      setLoading(false);
    }
  }

  if (!isSupported || isSubscribed) return null;

  return (
    <div className="card" style={{ marginBottom: '1.5rem', background: '#39FF14', border: '4px solid #000' }}>
      <h3 style={{ marginTop: 0 }}>Ativar Lembretes?</h3>
      <p>Receba avisos de novos treinos e lembretes de atividade diretamente no seu celular.</p>
      <BrutalistButton onClick={subscribe} disabled={loading} style={{ width: '100%' }}>
        {loading ? 'ATIVANDO...' : 'ATIVAR NOTIFICAÇÕES'}
      </BrutalistButton>
    </div>
  );
}
