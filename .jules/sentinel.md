## 2024-05-20 - [Missing Authorization Check in Server Action]
**Vulnerability:** The `updateExerciseMedia` server action in `src/app/actions/exercise-actions.ts` did not check if the user was authorized (a trainer) before allowing them to update exercise media.
**Learning:** Server actions need explicit authorization checks (e.g., verifying user role from the `profiles` table) even if they check for authentication (`supabase.auth.getUser()`), as any logged-in user could have hit the endpoint.
**Prevention:** Always implement role-based access control (RBAC) checks in server actions that modify shared or sensitive resources, in addition to relying on Row Level Security (RLS) if configured.
