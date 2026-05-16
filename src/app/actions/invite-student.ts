'use server'

import { createClient } from '@supabase/supabase-js'
import { createServerSupabaseClient } from '@/lib/supabase-server'

export type ActionResponse = {
  success: boolean
  message: string
  userId?: string
}

export async function inviteStudent(
  prevState: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  const email = formData.get('email') as string
  const fullName = formData.get('full_name') as string

  if (!email || !fullName) {
    return { success: false, message: 'E-mail e Nome são obrigatórios.' }
  }

  try {
    // 1. Verify caller is authenticated
    const supabase = await createServerSupabaseClient()
    const { data: { user }, error: userError } = await supabase.auth.getUser()
    
    if (userError || !user) {
      return { success: false, message: 'Não autorizado. Por favor, faça login.' }
    }

    // Verify caller is a trainer
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (profile?.role !== 'trainer') {
      return { success: false, message: 'Proibido. Apenas treinadores podem convidar alunos.' }
    }

    // 2. Initialize Supabase Admin client
    const adminUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
    const adminKey = process.env.SUPABASE_SERVICE_ROLE_KEY

    if (!adminKey) {
      return { success: false, message: 'Erro de configuração do servidor: Chave de admin ausente.' }
    }

    const supabaseAdmin = createClient(adminUrl, adminKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    })

    // 3. Invite the user
    // We pass the full_name in user_metadata so the trigger handle_new_user picks it up
    const { data: inviteData, error: inviteError } = await supabaseAdmin.auth.admin.inviteUserByEmail(email, {
      data: { full_name: fullName }
    })

    if (inviteError) {
      console.error('Invite Error:', inviteError)
      return { success: false, message: inviteError.message }
    }

    // 4. Update the created profile to set the role to 'student'
    if (inviteData?.user?.id) {
      const { error: updateError } = await supabaseAdmin
        .from('profiles')
        .update({ role: 'student' })
        .eq('id', inviteData.user.id)

      if (updateError) {
        console.error('Profile Update Error:', updateError)
        return { success: false, message: 'Usuário convidado, mas falha ao definir a função.' }
      }
    }

    return { success: true, message: `${fullName} convidado com sucesso!`, userId: inviteData?.user?.id }
  } catch (err) {
    console.error('Action Exception:', err)
    return { success: false, message: 'Ocorreu um erro inesperado.' }
  }
}
