'use server';

import { z } from 'zod';
import { createServerClient } from '@/lib/supabase/supabase-server';
import { ProgressPhotoSchema } from '@/lib/validations';

export async function createProgressPhoto(data: unknown) {
  try {
    const validated = ProgressPhotoSchema.parse(data);
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'trainer') throw new Error('Acesso negado: Apenas treinadores podem adicionar fotos');

    const { data: studentProfile } = await supabase
      .from('profiles')
      .select('trainer_id')
      .eq('id', validated.student_id)
      .single();

    if (studentProfile?.trainer_id !== user.id) {
      throw new Error('Acesso negado');
    }

    const { data: photo, error } = await supabase
      .from('progress_photos')
      .insert({
        student_id: validated.student_id,
        trainer_id: user.id,
        photo_url: validated.photo_url,
        category: validated.category,
        notes: validated.notes || null,
      })
      .select()
      .single();

    if (error) throw error;
    return photo;
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(error.issues.map(e => e.message).join(', '));
    }
    const errorMessage = error instanceof Error ? error.message : 'Falha ao adicionar foto';
    console.error('createProgressPhoto Error:', error);
    throw new Error(errorMessage);
  }
}

export async function getStudentPhotos(studentId: string) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    // Verify trainer-student relationship
    const { data: profile } = await supabase
      .from('profiles')
      .select('role, trainer_id')
      .eq('id', user.id)
      .single();

    if (profile?.role === 'student' && user.id !== studentId) {
      throw new Error('Acesso negado');
    }
    if (profile?.role === 'trainer') {
      const { data: studentProfile } = await supabase
        .from('profiles')
        .select('trainer_id')
        .eq('id', studentId)
        .single();
      if (studentProfile?.trainer_id !== user.id) {
        throw new Error('Acesso negado');
      }
    }

    const { data: photos, error } = await supabase
      .from('progress_photos')
      .select('*')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return photos;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Falha ao buscar fotos';
    console.error('getStudentPhotos Error:', error);
    throw new Error(errorMessage);
  }
}

export async function deleteProgressPhoto(photoId: string) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { error } = await supabase
      .from('progress_photos')
      .delete()
      .eq('id', photoId)
      .eq('trainer_id', user.id);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Falha ao excluir foto';
    console.error('deleteProgressPhoto Error:', error);
    throw new Error(errorMessage);
  }
}

export async function getUploadUrl(studentId: string, fileName: string) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const safeFileName = fileName.replaceAll('/', '_').replaceAll('\\', '_');
    const { data: profile } = await supabase
      .from('profiles')
      .select('role, trainer_id')
      .eq('id', user.id)
      .single();

    if (profile?.role === 'student') {
      if (studentId !== user.id) {
        throw new Error('Acesso negado');
      }
    } else if (profile?.role === 'trainer') {
      const { data: studentProfile } = await supabase
        .from('profiles')
        .select('trainer_id')
        .eq('id', studentId)
        .single();

      if (studentProfile?.trainer_id !== user.id) {
        throw new Error('Acesso negado');
      }
    } else {
      throw new Error('Acesso negado');
    }

    const filePath = `${studentId}/${Date.now()}-${safeFileName}`;

    const { data, error } = await supabase.storage
      .from('progress-photos')
      .createSignedUploadUrl(filePath);

    if (error) throw error;
    return { uploadUrl: data.signedUrl, path: filePath };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Falha ao gerar URL de upload';
    console.error('getUploadUrl Error:', error);
    throw new Error(errorMessage);
  }
}

export async function getPhotoUrl(path: string) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { data, error } = await supabase.storage
      .from('progress-photos')
      .createSignedUrl(path, 3600);

    if (error) throw error;
    return data.signedUrl;
  } catch (error) {
    console.error('getPhotoUrl Error:', error);
    return null;
  }
}
