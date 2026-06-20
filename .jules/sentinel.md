## 2025-03-08 - Added Role-Based Authorization Check to Assessment Actions
**Vulnerability:** Missing authorization check on `createAssessment` and `savePhysicalMetrics` in `src/app/actions/assessment-actions.ts`. They only checked if the user was authenticated, allowing any authenticated user (e.g., students) to perform these actions if they hit the endpoint.
**Learning:** In Supabase server actions, relying solely on RLS is insufficient for actions performing sensitive operations; explicit role-based authorization checks (e.g., verifying the 'trainer' role in the `profiles` table) must be implemented.
**Prevention:** Always explicitly query the `profiles` table to verify the authenticated user possesses the correct role before executing sensitive database operations.
