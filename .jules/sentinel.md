## 2024-06-10 - Path Traversal via Unsanitized File Name
**Vulnerability:** Found unsanitized external user input (`file.name`) being used directly to construct backend system paths (Supabase Storage locations) in `src/app/actions/assessment-actions.ts`.
**Learning:** This codebase trusted the Next.js/Browser `File` object's `.name` property implicitly, which can lead to path traversal vulnerabilities and arbitrary file overwrites.
**Prevention:** Always sanitize external user input, such as file names (`file.name`), using a regex like `replace(/[^a-zA-Z0-9.-]/g, '_')` to prevent path traversal and arbitrary file overwrite vulnerabilities when constructing backend system paths.
