## 2026-05-26 - Missing Authentication Check in Assessment Actions
**Vulnerability:** The `getStudentPhysicalHistory` and `getStudentPhotos` functions in `src/app/actions/assessment-actions.ts` lack authentication checks.
**Learning:** In Supabase server actions, do not rely solely on Row Level Security (RLS). Always explicitly verify authentication (`supabase.auth.getUser()`) and authorization before executing logic.
**Prevention:** Always include `const { data: { user } } = await supabase.auth.getUser();` and check `if (!user) throw new Error('Não autorizado');` at the beginning of server actions.
