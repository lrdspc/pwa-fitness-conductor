import { z } from 'zod';

export const AssessmentSchema = z.object({
  student_id: z.string().uuid('ID do aluno inválido'),
  objective: z.string().min(1, 'Objetivo é obrigatório'),
  experience_level: z.string().min(1, 'Nível de experiência é obrigatório'),
  limitations: z.string().optional(),
  weight: z.number().positive('Peso deve ser positivo'),
  height: z.number().positive('Altura deve ser positiva'),
});

export const PhysicalMetricsSchema = z.object({
  student_id: z.string().uuid('ID do aluno inválido'),
  weight_kg: z.number().positive('Peso deve ser positivo'),
  neck_cm: z.number().nonnegative().optional(),
  chest_cm: z.number().nonnegative().optional(),
  waist_cm: z.number().nonnegative().optional(),
  abdomen_cm: z.number().nonnegative().optional(),
  hip_cm: z.number().nonnegative().optional(),
  biceps_r_cm: z.number().nonnegative().optional(),
  biceps_l_cm: z.number().nonnegative().optional(),
  thigh_r_cm: z.number().nonnegative().optional(),
  thigh_l_cm: z.number().nonnegative().optional(),
  calf_r_cm: z.number().nonnegative().optional(),
  calf_l_cm: z.number().nonnegative().optional(),
  skinfold_chest_mm: z.number().nonnegative().optional(),
  skinfold_axillary_mm: z.number().nonnegative().optional(),
  skinfold_triceps_mm: z.number().nonnegative().optional(),
  skinfold_subscapular_mm: z.number().nonnegative().optional(),
  skinfold_abdominal_mm: z.number().nonnegative().optional(),
  skinfold_suprailiac_mm: z.number().nonnegative().optional(),
  skinfold_thigh_mm: z.number().nonnegative().optional(),
});

export const InviteSchema = z.object({
  fullName: z.string().min(3, 'O nome deve ter pelo menos 3 caracteres'),
  email: z.string().email('E-mail inválido'),
});

export const WorkoutSchema = z.object({
  student_id: z.string().uuid('ID do aluno inválido'),
  title: z.string().min(3, 'O título deve ter pelo menos 3 caracteres'),
  description: z.string().optional(),
});

export const WorkoutExerciseSchema = z.object({
  workout_id: z.string().uuid('ID do treino inválido'),
  exercise_id: z.string().uuid('ID do exercício inválido'),
  sets: z.number().int().min(1, 'Mínimo de 1 série'),
  reps: z.string().min(1, 'Repetições obrigatórias'),
  weight_kg: z.number().min(0, 'Carga não pode ser negativa'),
  order_index: z.number().int().min(0),
  rest_seconds: z.number().int().min(0, 'Tempo de descanso não pode ser negativo').default(60),
});

export const PushSubscriptionSchema = z.object({
  endpoint: z.string().url(),
  keys: z.object({
    p256dh: z.string(),
    auth: z.string(),
  }),
});

export const MessageSchema = z.object({
  receiver_id: z.string().uuid('ID do destinatário inválido'),
  content: z.string().min(1, 'A mensagem não pode estar vazia').max(1000, 'Mensagem muito longa'),
});

export const WorkoutSessionSchema = z.object({
  workout_id: z.string().uuid('ID do treino inválido'),
  status: z.enum(['started', 'paused', 'completed', 'abandoned']).default('started'),
  current_exercise_index: z.number().int().min(0).default(0),
  total_sets_completed: z.number().int().min(0).default(0),
  total_volume: z.number().min(0).default(0),
});

export const NotificationSchema = z.object({
  user_id: z.string().uuid('ID do usuário inválido'),
  type: z.string().min(1, 'Tipo de notificação é obrigatório'),
  title: z.string().min(1, 'Título é obrigatório'),
  body: z.string().optional(),
  link: z.string().optional(),
});

export const WorkoutTemplateSchema = z.object({
  title: z.string().min(3, 'O título deve ter pelo menos 3 caracteres'),
  description: z.string().optional(),
});

export const TemplateExerciseSchema = z.object({
  template_id: z.string().uuid('ID do template inválido'),
  exercise_id: z.string().uuid('ID do exercício inválido'),
  sets: z.number().int().min(1, 'Mínimo de 1 série'),
  reps: z.string().min(1, 'Repetições obrigatórias'),
  weight_kg: z.number().min(0, 'Carga não pode ser negativa').nullable().optional(),
  order_index: z.number().int().min(0),
  rest_seconds: z.number().int().min(0, 'Tempo de descanso não pode ser negativo').default(60),
});

export const ProgressPhotoSchema = z.object({
  student_id: z.string().uuid('ID do aluno inválido'),
  photo_url: z.string().url('URL da foto inválida'),
  category: z.enum(['front', 'back', 'side'], { message: 'Categoria inválida' }),
  notes: z.string().optional(),
});
