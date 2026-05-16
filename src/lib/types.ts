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
  reps: number;
  weight_kg: number;
  exercises: {
    name: string;
  };
};

export type Profile = {
  id: string;
  updated_at: string | null;
  full_name: string | null;
  role: 'trainer' | 'student' | null;
};
