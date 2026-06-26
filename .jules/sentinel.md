## 2024-05-18 - Fix Path Traversal in Photo Upload
**Vulnerability:** External user input `file.name` was used to construct a Supabase storage path without sanitization in `src/app/actions/assessment-actions.ts`. This could allow path traversal or arbitrary file overwrite vulnerabilities if a malicious filename (e.g. containing `../`) was uploaded.
**Learning:** Next.js Server Actions handling FormData uploads must treat file names as untrusted external inputs. `File.name` cannot be implicitly trusted when generating backend object keys or file system paths.
**Prevention:** Always sanitize uploaded file names using an allowlist approach (e.g. `replace(/[^a-zA-Z0-9.-]/g, _)`) before using them in storage paths or database inserts.
