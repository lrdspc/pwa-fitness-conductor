## 2026-07-04 - Path Traversal in Supabase Storage
**Vulnerability:** User-provided `file.name` was implicitly trusted when constructing backend system paths for Supabase Storage uploads.
**Learning:** Even when using higher-level storage APIs like Supabase, unvalidated file names can lead to path traversal (`../`) and arbitrary file overwrites within the storage bucket.
**Prevention:** Always sanitize external file names (e.g., using `replace(/[^a-zA-Z0-9.-]/g, '_')`) before using them in server-side path construction.
