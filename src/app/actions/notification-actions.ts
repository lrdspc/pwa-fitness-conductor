'use server';

import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
import { createServerClient } from '@/lib/supabase/supabase-server';
import { PushSubscriptionSchema, NotificationSchema } from '@/lib/validations';
import webpush from 'web-push';

const vapidPublic = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
const vapidPrivate = process.env.VAPID_PRIVATE_KEY;

if (vapidPublic && vapidPrivate && vapidPublic.length > 60 && vapidPrivate.length > 30) {
  webpush.setVapidDetails(
    process.env.VAPID_SUBJECT || 'mailto:admin@example.com',
    vapidPublic,
    vapidPrivate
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
    if (!process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || !process.env.VAPID_PRIVATE_KEY) {
      if (process.env.NODE_ENV !== 'production') { console.warn('Web Push is not configured. Skipping notification send.'); }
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

export async function createNotification(data: unknown) {
  try {
    const validated = NotificationSchema.parse(data);
    const supabase = await createServerClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return { success: false, error: 'Não autorizado' };
    }

    const { data: senderProfile, error: senderProfileError } = await supabase
      .from('profiles')
      .select('role, trainer_id')
      .eq('id', user.id)
      .single();

    if (senderProfileError || !senderProfile) {
      return { success: false, error: 'Falha ao carregar perfil' };
    }

    const isSelf = validated.user_id === user.id;
    const isStudentToTrainer = senderProfile.role === 'student' && senderProfile.trainer_id === validated.user_id;
    let isTrainerToStudent = false;

    if (senderProfile.role === 'trainer' && validated.user_id !== user.id) {
      const { data: receiverProfile } = await supabase
        .from('profiles')
        .select('role, trainer_id')
        .eq('id', validated.user_id)
        .single();

      isTrainerToStudent = receiverProfile?.role === 'student' && receiverProfile.trainer_id === user.id;
    }

    if (!isSelf && !isStudentToTrainer && !isTrainerToStudent) {
      return { success: false, error: 'Acesso negado' };
    }

    const adminUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const adminKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!adminUrl || !adminKey) {
      return { success: false, error: 'Erro de configuração do servidor' };
    }

    const supabaseAdmin = createClient(adminUrl, adminKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const { data: notification, error } = await supabaseAdmin
      .from('notifications')
      .insert({
        user_id: validated.user_id,
        type: validated.type,
        title: validated.title,
        body: validated.body || null,
        link: validated.link || null,
      })
      .select()
      .single();

    if (error) throw error;
    return notification;
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.issues.map(e => e.message).join(', ') };
    }
    const errorMessage = error instanceof Error ? error.message : 'Falha ao criar notificação';
    console.error('createNotification Error:', error);
    return { success: false, error: errorMessage };
  }
}

export async function getUserNotifications() {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { data: notifications, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) throw error;
    return notifications;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Falha ao buscar notificações';
    console.error('getUserNotifications Error:', error);
    throw new Error(errorMessage);
  }
}

export async function getUnreadCount() {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return 0;

    const { count, error } = await supabase
      .from('notifications')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('is_read', false);

    if (error) return 0;
    return count || 0;
  } catch {
    return 0;
  }
}

export async function markAsRead(notificationId: string) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId)
      .eq('user_id', user.id);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Falha ao marcar como lida';
    console.error('markAsRead Error:', error);
    throw new Error(errorMessage);
  }
}

export async function markAllAsRead() {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('user_id', user.id)
      .eq('is_read', false);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Falha ao marcar todas como lidas';
    console.error('markAllAsRead Error:', error);
    throw new Error(errorMessage);
  }
}
