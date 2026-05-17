'use server';

import { createServerClient } from '@/lib/supabase/supabase-server';
import { MessageSchema } from '@/lib/validations';

export async function sendMessage(data: unknown) {
  try {
    const validated = MessageSchema.parse(data);
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    // Verify trainer-student relationship
    const { data: senderProfile } = await supabase
      .from('profiles')
      .select('role, trainer_id')
      .eq('id', user.id)
      .single();

    const isTrainerToStudent = senderProfile?.role === 'trainer' && validated.receiver_id !== user.id;
    const isStudentToTrainer = senderProfile?.role === 'student' && validated.receiver_id === senderProfile.trainer_id;

    if (!isTrainerToStudent && !isStudentToTrainer) {
      return { success: false, error: 'Acesso negado: Sem vínculo com o destinatário' };
    }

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
      .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
      .or(`sender_id.eq.${otherUserId},receiver_id.eq.${otherUserId}`)
      .order('created_at', { ascending: true });

    if (error) throw error;
    const filtered = messages?.filter(
      m => (m.sender_id === user.id && m.receiver_id === otherUserId) ||
           (m.sender_id === otherUserId && m.receiver_id === user.id)
    );
    return filtered;
  } catch (error) {
    console.error('Erro ao carregar histórico:', error);
    return [];
  }
}
