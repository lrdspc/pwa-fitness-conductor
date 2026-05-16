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
};
