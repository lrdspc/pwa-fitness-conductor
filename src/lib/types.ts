export type WorkoutLog = {
  workoutId: string;
  exerciseId: string;
  weight: number;
  reps: number;
  timestamp: string;
};

export type ExerciseEntry = {
  exercise_id: string;
  sets: number;
  reps: number | string;
  weight_kg: number;
  order_index: number;
  rest_seconds: number;
  exercises: {
    name: string;
    video_url?: string;
    thumbnail_url?: string;
  };
};

export type ExerciseMetadata = {
  id: string;
  name: string;
  video_url?: string;
  thumbnail_url?: string;
};

export type Profile = {
  id: string;
  updated_at: string | null;
  full_name: string | null;
  role: 'trainer' | 'student' | null;
  current_streak?: number;
  longest_streak?: number;
  last_workout_date?: string | null;
};

export type PhysicalMetrics = {
  id?: string;
  student_id: string;
  trainer_id: string;
  weight_kg: number;
  neck_cm?: number;
  chest_cm?: number;
  waist_cm?: number;
  abdomen_cm?: number;
  hip_cm?: number;
  biceps_r_cm?: number;
  biceps_l_cm?: number;
  thigh_r_cm?: number;
  thigh_l_cm?: number;
  calf_r_cm?: number;
  calf_l_cm?: number;
  skinfold_chest_mm?: number;
  skinfold_axillary_mm?: number;
  skinfold_triceps_mm?: number;
  skinfold_subscapular_mm?: number;
  skinfold_abdominal_mm?: number;
  skinfold_suprailiac_mm?: number;
  skinfold_thigh_mm?: number;
  created_at?: string;
};

export type Message = {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  is_read: boolean;
  created_at: string;
};

