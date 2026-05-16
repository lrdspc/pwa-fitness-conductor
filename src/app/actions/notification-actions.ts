'use server';

import { createServerClient } from '@/lib/supabase/supabase-server';
import { PushSubscriptionSchema } from '@/lib/validations';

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
