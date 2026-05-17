-- Function to update user streaks on workout log insertion
CREATE OR REPLACE FUNCTION public.update_user_streak()
RETURNS TRIGGER AS $$
DECLARE
    last_date DATE;
    current_user_id UUID;
BEGIN
    current_user_id := NEW.student_id;
    
    -- Get the last workout date from profile
    SELECT last_workout_date INTO last_date FROM public.profiles WHERE id = current_user_id;
    
    -- If it's a new day
    IF last_date IS NULL OR last_date < CURRENT_DATE THEN
        -- If it was yesterday, increment streak
        IF last_date = CURRENT_DATE - INTERVAL '1 day' THEN
            UPDATE public.profiles 
            SET current_streak = current_streak + 1,
                last_workout_date = CURRENT_DATE,
                longest_streak = GREATEST(longest_streak, current_streak + 1)
            WHERE id = current_user_id;
        -- If it's today, just update last_workout_date (already done)
        ELSIF last_date = CURRENT_DATE THEN
            -- Do nothing
            NULL;
        -- If it was more than 1 day ago, reset streak to 1
        ELSE
            UPDATE public.profiles 
            SET current_streak = 1,
                last_workout_date = CURRENT_DATE,
                longest_streak = GREATEST(longest_streak, 1)
            WHERE id = current_user_id;
        END IF;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to fire after inserting a workout log
CREATE OR REPLACE TRIGGER on_workout_log_inserted
AFTER INSERT ON public.workout_logs
FOR EACH ROW
EXECUTE FUNCTION public.update_user_streak();
