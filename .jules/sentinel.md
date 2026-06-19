
## 2024-05-18 - Missing IDOR Authorization and Path Traversal in File Upload
**Vulnerability:** Found `getStudentPhysicalHistory` and `getStudentPhotos` missing explicit role authorization, allowing IDOR via the `studentId` parameter. Found `uploadEvolutionPhoto` blindly concatenating `file.name` to a Supabase Storage path, causing a path traversal/arbitrary file overwrite risk.
**Learning:** `supabase.auth.getUser()` alone doesn't prevent IDOR. Without checking the requestor's role in the `profiles` table or ensuring they own the record (`user.id === studentId`), any authenticated user could query another's data. Likewise, implicit trust of `file.name` directly maps to the storage path.
**Prevention:** Always combine `auth.getUser()` with explicit RBAC queries (`profile.role === 'trainer'`) or ownership checks. Always sanitize external `file.name` inputs via `replace(/[^a-zA-Z0-9.-]/g, '_')` before appending to backend paths.
