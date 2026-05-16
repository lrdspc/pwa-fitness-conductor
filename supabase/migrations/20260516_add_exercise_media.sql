-- Add video and thumbnail support to exercises
alter table public.exercises
add column video_url text,
add column thumbnail_url text;

-- Update RLS (optional but good practice to ensure policies cover new columns if restricted, 
-- though current policies are viewable by everyone)
-- Policies for 'exercises' are already 'viewable by everyone'.
