DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'notifications'
      AND policyname = 'System can insert notifications for users'
  ) THEN
    DROP POLICY "System can insert notifications for users" ON public.notifications;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'notifications'
      AND policyname = 'Service role can insert notifications'
  ) THEN
    DROP POLICY "Service role can insert notifications" ON public.notifications;
  END IF;

  CREATE POLICY "Service role can insert notifications" ON public.notifications
    FOR INSERT
    TO service_role
    WITH CHECK (true);
END $$;
