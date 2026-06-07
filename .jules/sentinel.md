## 2024-05-24 - Path Traversal in Supabase Storage Upload
**Vulnerability:** Implicitly trusting `file.name` from user input in the Supabase Storage upload flow, which could lead to path traversal vulnerabilities (e.g., uploading files outside the intended directory or arbitrary file overwrites) if `file.name` contained characters like `../` or `/`.
**Learning:** External user inputs, especially file names, can never be trusted. Even when generating unique file names via `user.id` and `Date.now()`, the unsanitized `file.name` suffix exposes the system to injection attacks.
**Prevention:** Always sanitize `file.name` (e.g., using `replace(/[^a-zA-Z0-9.-]/g, '_')`) before appending it to backend storage paths to prevent path traversal and unexpected character issues.
