'use server'

import { createClient } from '@supabase/supabase-js'
import { createServerSupabaseClient } from '@/lib/supabase-server'

export type ActionResponse = {
  success: boolean
  message: string
}

export async function inviteStudent(
  prevState: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  const email = formData.get('email') as string
  const fullName = formData.get('full_name') as string

  if (!email || !fullName) {
    return { success: false, message: 'Email and Name are required.' }
  }

  try {
    // 1. Verify caller is authenticated
    const supabase = await createServerSupabaseClient()
    const { data: { user }, error: userError } = await supabase.auth.getUser()
    
    if (userError || !user) {
      return { success: false, message: 'Unauthorized. Please log in.' }
    }

    // Verify caller is a trainer
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (profile?.role !== 'trainer') {
      return { success: false, message: 'Forbidden. Only trainers can invite students.' }
    }

    // 2. Initialize Supabase Admin client
    const adminUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
    const adminKey = process.env.SUPABASE_SERVICE_ROLE_KEY

    if (!adminKey) {
      return { success: false, message: 'Server configuration error: Missing admin key.' }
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
        return { success: false, message: 'User invited, but failed to set role.' }
      }
    }

    return { success: true, message: `Successfully invited ${fullName}!` }
  } catch (err) {
    console.error('Action Exception:', err)
    return { success: false, message: 'An unexpected error occurred.' }
  }
}
