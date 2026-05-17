'use server';

import { createServerClient } from '@/lib/supabase/supabase-server';
import { PushSubscriptionSchema } from '@/lib/validations';
import webpush from 'web-push';

if (process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
  webpush.setVapidDetails(
    process.env.VAPID_SUBJECT || 'mailto:admin@example.com',
    process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
  );
}

export async function saveSubscription(subscription: unknown) {
  try {
    const validated = PushSubscriptionSchema.parse(subscription);
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { error } = await supabase
      .from('push_subscriptions')
      .upsert({
        user_id: user.id,
        subscription_json: validated,
      }, { onConflict: 'user_id, subscription_json' });

    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error('Erro ao salvar assinatura:', error);
    return { success: false, error: 'Falha ao registrar notificações' };
  }
}

export async function sendPushNotification(userId: string, payload: { title: string; body: string; url?: string }) {
  try {
    // Only attempt to send if VAPID keys are configured
    if (!process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || !process.env.VAPID_PRIVATE_KEY) {
      console.log('Web Push is not configured. Skipping notification send.');
      return;
    }

    const supabase = await createServerClient();
    const { data: subscriptions } = await supabase
      .from('push_subscriptions')
      .select('subscription_json')
      .eq('user_id', userId);

    if (!subscriptions || subscriptions.length === 0) return;

    const promises = subscriptions.map(sub => 
      webpush.sendNotification(
        sub.subscription_json as webpush.PushSubscription, 
        JSON.stringify(payload)
      ).catch(e => console.error('Push send error:', e))
    );

    await Promise.all(promises);
  } catch (error) {
    console.error('Failed to send push notification:', error);
  }
}
