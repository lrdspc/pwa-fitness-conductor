'use server';
import { createClient } from '@supabase/supabase-js';
import { createServerClient } from '@/lib/supabase/supabase-server';
import { InviteSchema } from '@/lib/validations';

export type ActionResponse = {
  success: boolean;
  message: string;
  userId?: string;
};

/**
 * Invites a student via email and sets their initial role to 'student'.
 */
export async function inviteStudent(
  arg1: { name: string, email: string } | ActionResponse | null,
  arg2?: FormData
): Promise<ActionResponse> {
  let rawFullName: string | null = null;
  let rawEmail: string | null = null;

  if (arg2 instanceof FormData) {
    rawEmail = arg2.get('email') as string;
    rawFullName = arg2.get('full_name') as string;
  } else if (arg1 && typeof arg1 === 'object' && 'email' in arg1) {
    rawFullName = (arg1 as { name: string }).name;
    rawEmail = (arg1 as { email: string }).email;
  }

  // Validate with Zod
  const validation = InviteSchema.safeParse({ fullName: rawFullName, email: rawEmail });
  if (!validation.success) {
    return { 
      success: false, 
      message: validation.error.issues.map(e => e.message).join(', ') 
    };
  }

  const { fullName, email } = validation.data;

  try {
    // 1. Verify caller is authenticated
    const supabase = await createServerClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError || !user) {
      return { success: false, message: 'Não autorizado. Por favor, faça login.' };
    }

    // Verify caller is a trainer
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'trainer') {
      return { success: false, message: 'Proibido. Apenas treinadores podem convidar alunos.' };
    }

    // 2. Initialize Supabase Admin client
    const adminUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const adminKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!adminUrl || !adminKey) {
      return { success: false, message: 'Erro de configuração do servidor: Variáveis de ambiente ausentes.' };
    }

    const supabaseAdmin = createClient(adminUrl, adminKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });

    // 3. Invite the user
    const { data: inviteData, error: inviteError } = await supabaseAdmin.auth.admin.inviteUserByEmail(email, {
      data: { full_name: fullName }
    });

    if (inviteError) {
      console.error('Invite Error:', inviteError);
      return { success: false, message: inviteError.message };
    }

    // 4. Update the created profile to set the role to 'student' and link to trainer
    if (inviteData?.user?.id) {
      const { error: updateError } = await supabaseAdmin
        .from('profiles')
        .update({
          role: 'student',
          trainer_id: user.id
        })
        .eq('id', inviteData.user.id);

      if (updateError) {
        console.error('Profile Update Error:', updateError);
        // Attempt to clean up the orphaned auth user
        await supabaseAdmin.auth.admin.deleteUser(inviteData.user.id).catch(() => {});
        return { success: false, message: 'Falha ao configurar perfil do aluno.' };
      }
    }

    return { success: true, message: `${fullName} convidado com sucesso!`, userId: inviteData?.user?.id };
  } catch (err) {
    console.error('Action Exception:', err);
    return { success: false, message: 'Ocorreu um erro inesperado.' };
  }
}
