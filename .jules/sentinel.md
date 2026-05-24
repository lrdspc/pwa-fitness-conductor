
## 2024-05-24 - IDOR in Assessment Server Actions
**Vulnerability:** Server Actions `getStudentPhysicalHistory` and `getStudentPhotos` lacked explicit `supabase.auth.getUser()` and role-based authorization checks, allowing any caller (even unauthenticated) to fetch sensitive physical metrics and evolution photos for any student by passing their `studentId`.
**Learning:** Next.js Server Actions are public endpoints by default. Relying solely on client-side routing or RLS (if not strictly configured) is insufficient. Every Server Action that accesses sensitive data must explicitly verify authentication (`getUser()`) and authorization (role or data ownership) before executing queries.
**Prevention:** Always implement `const { data: { user } } = await supabase.auth.getUser();` at the very beginning of every Server Action, followed by a check against the `profiles` table to ensure the user has the right role or is accessing their own data.
