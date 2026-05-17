# Supabase Database Schema

## Overview
- **Project**: PWA Fitness Conductor
- **Database**: PostgreSQL on Supabase
- **URL**: https://pgrdfrsjjszadjtshdui.supabase.co

## Tables

### 1. profiles
```sql
id (uuid, PK, FK -> auth.users)
updated_at (timestamp)
full_name (text)
role (text) -- 'trainer' | 'student'
trainer_id (uuid, FK -> profiles) -- para alunos
```
RLS: Public read, users manage own.

### 2. workouts
```sql
id (uuid, PK)
trainer_id (uuid, FK -> profiles)
student_id (uuid, FK -> profiles)
title (text)
description (text)
created_at (timestamp)
```
RLS: Trainers manage, students view own.

### 3. exercises
```sql
id (uuid, PK)
name (text)
description (text)
video_url (text)
thumbnail_url (text)
```
RLS: Public read.

### 4. workout_exercises
```sql
id (uuid, PK)
workout_id (uuid, FK -> workouts)
exercise_id (uuid, FK -> exercises)
sets (int)
reps (text)
weight_kg (numeric)
rest_seconds (int)
order_index (int)
```
RLS: Trainers manage.

### 5. assessments
```sql
id (uuid, PK)
student_id (uuid, FK -> profiles)
trainer_id (uuid, FK -> profiles)
objective (text)
experience_level (text)
limitations (text)
weight_kg (numeric)
height_cm (numeric)
created_at (timestamp)
```
RLS: Trainers manage, students view own.

### 6. physical_metrics
```sql
id (uuid, PK)
student_id (uuid, FK -> profiles)
trainer_id (uuid, FK -> profiles)
weight_kg (numeric)
neck_cm, chest_cm, waist_cm, abdomen_cm, hip_cm
biceps_r_cm, biceps_l_cm, thigh_r_cm, thigh_l_cm, calf_r_cm, calf_l_cm
skinfold_chest_mm, skinfold_axillary_mm, skinfold_triceps_mm
skinfold_subscapular_mm, skinfold_abdominal_mm, skinfold_suprailiac_mm, skinfold_thigh_mm
created_at (timestamp)
```
RLS: Trainers manage, students view own.

### 7. messages
```sql
id (uuid, PK)
sender_id (uuid, FK -> auth.users)
receiver_id (uuid, FK -> auth.users)
content (text)
is_read (boolean)
created_at (timestamp)
```
RLS: Users view/send own. Realtime enabled.

### 8. push_subscriptions
```sql
id (uuid, PK)
user_id (uuid, FK -> auth.users)
subscription_json (text)
created_at (timestamp)
```

## Auth Trigger
```sql
-- Function: handle_new_user()
-- Trigger: on_auth_user_created
Creates profile automatically on signup.
```

## Migrations
Local: `supabase/migrations/`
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