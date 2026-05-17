'use server';

import { createServerClient } from '@/lib/supabase/supabase-server';
import { MessageSchema } from '@/lib/validations';

export async function sendMessage(data: unknown) {
  try {
    const validated = MessageSchema.parse(data);
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { data: message, error } = await supabase
      .from('messages')
      .insert([{
        sender_id: user.id,
        receiver_id: validated.receiver_id,
        content: validated.content,
      }])
      .select()
      .single();

    if (error) throw error;
    return { success: true, message };
  } catch (error) {
    console.error('Erro ao enviar mensagem:', error);
    return { success: false, error: 'Falha ao enviar mensagem' };
  }
}

export async function getMessageHistory(otherUserId: string) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { data: messages, error } = await supabase
      .from('messages')
      .select('*')
      .or(`and(sender_id.eq.${user.id},receiver_id.eq.${otherUserId}),and(sender_id.eq.${otherUserId},receiver_id.eq.${user.id})`)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return messages;
  } catch (error) {
    console.error('Erro ao carregar histórico:', error);
    return [];
  }
}
