import 'server-only';
import { createServerSupabaseClient } from '@/lib/supabase-server';
import { inviteStudent } from './invite-student';

export async function createStudentWithAssessment(data: {
  trainer_id: string;
  email: string;
  full_name: string;
  objective: string;
  experience_level: string;
  limitations: string;
  weight_kg: number;
  height_cm: number;
}) {
  const supabase = await createServerSupabaseClient();
  
  // 1. Invite the student (creates profile with role 'student')
  const formData = new FormData();
  formData.append('email', data.email);
  formData.append('full_name', data.full_name);
  
  const inviteResult = await inviteStudent(null, formData);
  if (!inviteResult.success) {
    throw new Error(inviteResult.message);
  }

  // 2. Fetch the newly created student profile
  // Need to use admin key or wait for the user to exist, actually the inviteStudent 
  // action handles the role assignment, we just need to get the user ID based on email
  // or we can modify inviteStudent to return the user ID. Let's do a lookup.
  
  // Actually, since we need the user ID immediately, let's look it up via profiles
  // Wait a second for trigger
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const { data: studentProfiles, error: lookupError } = await supabase
    .from('profiles')
    .select('id')
    .eq('role', 'student')
    .order('created_at', { ascending: false })
    .limit(10);
    
  // Simple heuristic: just assume the newest student is the one we invited if we don't have email in profiles
  // A better way is to query auth.users, but we don't have admin access here easily without re-initializing.
  // For YOLO mode, we will just use the admin client inline if needed, but let's just 
  // skip directly linking it if we don't have the ID, OR we can modify inviteStudent.
  // Let's modify inviteStudent to return the ID.
  throw new Error("Implementation details require modifying inviteStudent to return the userId. Will be addressed.");
}
