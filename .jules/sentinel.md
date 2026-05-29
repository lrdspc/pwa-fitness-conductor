## 2025-05-29 - Missing Authorization in Server Actions
**Vulnerability:** The `updateExerciseMedia` server action allowed any authenticated user to update exercises, as it lacked a check for the `trainer` role.
**Learning:** Supabase RLS policies on the `exercises` table were set to "Public read" but didn't prevent updates if the server action itself executed queries using a server client that bypasses or doesn't enforce role checks inherently without explicit code logic.
**Prevention:** Always explicitly verify authorization (e.g., checking user role in the `profiles` table) in Supabase server actions before executing sensitive logic, even if authentication is verified.
