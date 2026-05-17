# Supabase Database Schema

## Overview
- **Project**: PWA Fitness Conductor
- **Database**: PostgreSQL on Supabase
- **URL**: https://pgrdfrsjjszadjtshdui.supabase.co

## Tables

### 1. profiles
User profiles with roles (trainer/student).
```sql
- id (uuid, PK, references auth.users)
- updated_at (timestamp)
- full_name (text)
- role (text, check: 'trainer' | 'student')
```

### 2. workouts
Training programs created by trainers for students.
```sql
- id (uuid, PK)
- trainer_id (uuid, FK -> profiles)
- student_id (uuid, FK -> profiles)
- title (text)
- description (text)
- created_at (timestamp)
```

### 3. exercises
Exercise library.
```sql
- id (uuid, PK)
- name (text)
- description (text)
- video_url (text)
- thumbnail_url (text)
```

### 4. workout_exercises
Exercises assigned to workouts.
```sql
- id (uuid, PK)
- workout_id (uuid, FK -> workouts)
- exercise_id (uuid, FK -> exercises)
- sets (int)
- reps (text)
- weight_kg (numeric)
- order_index (int)
```

### 5. assessments
Student anamnesis/initial assessment.
```sql
- id (uuid, PK)
- student_id (uuid, FK -> profiles)
- trainer_id (uuid, FK -> profiles)
- objective (text)
- experience_level (text)
- limitations (text)
- weight_kg (numeric)
- height_cm (numeric)
- created_at (timestamp)
```

### 6. physical_metrics
Periodic physical measurements.
```sql
- id (uuid, PK)
- student_id (uuid, FK -> profiles)
- trainer_id (uuid, FK -> profiles)
- weight_kg (numeric)
- neck_cm, chest_cm, waist_cm, abdomen_cm, hip_cm
- biceps_r_cm, biceps_l_cm, thigh_r_cm, thigh_l_cm, calf_r_cm, calf_l_cm
- skinfold_* (multiple measurements in mm)
- created_at (timestamp)
```

### 7. messages
Real-time chat between trainers and students.
```sql
- id (uuid, PK)
- sender_id (uuid, FK -> auth.users)
- receiver_id (uuid, FK -> auth.users)
- content (text)
- is_read (boolean)
- created_at (timestamp)
```

### 8. push_subscriptions
Web push notification subscriptions.
```sql
- id (uuid, PK)
- user_id (uuid, FK -> auth.users)
- subscription_json (text)
- created_at (timestamp)
```

## Row Level Security (RLS)

All tables have RLS enabled with policies:
- **profiles**: Public read, user insert/update own
- **workouts**: Trainers manage, students view own
- **exercises**: Public read
- **workout_exercises**: Trainers manage
- **assessments**: Trainers manage, students view own
- **physical_metrics**: Trainers manage, students view own
- **messages**: Users view/send own messages
- **push_subscriptions**: User manages own

## Auth Configuration
- Sign up: Admin invite only (trainers invite students)
- Authentication: Supabase Auth (email/password)
- Trigger: `handle_new_user()` creates profile on signup

## Migrations
All migrations are in `supabase/migrations/`:
- 20260516_create_profiles.sql
- 20260516_create_workouts.sql
- 20260516_create_assessments.sql
- 20260516_create_messages.sql
- 20260516_create_physical_metrics.sql
- 20260516_create_push_subscriptions.sql
- 20260516_add_exercise_media.sql
- 20260516_add_rest_timers.sql
- 20260516_backend_refinements.sql
- 20260516_fix_profile_rls.sql