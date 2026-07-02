## 2024-05-20 - Sanitize user-provided file names for storage uploads
**Vulnerability:** Path traversal and arbitrary file overwrite via unsanitized `file.name` in Supabase Storage.
**Learning:** External user input, such as file names (`file.name`), must never be implicitly trusted when constructing backend system paths (like Supabase Storage locations).
**Prevention:** Always sanitize file names (e.g., using a regex like `replace(/[^a-zA-Z0-9.-]/g, '_')`) before using them in storage paths.
