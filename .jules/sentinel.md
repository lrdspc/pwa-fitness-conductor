## 2024-05-28 - Add Explicit Authentication to Server Actions

**Vulnerability:** Found `getStudentPhysicalHistory` and `getStudentPhotos` missing explicit `await supabase.auth.getUser()` authentication checks, relying entirely on RLS or implicitly assumed state context in a Server Action.

**Learning:** In Supabase Server Actions, relying solely on Row Level Security (RLS) is insufficient. Attackers might invoke Server Actions directly. Authentication and Authorization (e.g. `supabase.auth.getUser()`) MUST be explicitly verified at the beginning of EVERY Server Action before interacting with the database.

**Prevention:** Always require explicitly verifying authentication (`supabase.auth.getUser()`) and authorization (role checks when appropriate) before performing database queries in any Server Action.
