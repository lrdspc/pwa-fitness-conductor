## 2024-07-08 - Path Traversal in Storage Uploads
**Vulnerability:** Unsanitized file names (`file.name`) were used directly in backend system paths (Supabase Storage locations), leading to potential path traversal and arbitrary file overwrite.
**Learning:** External user input, even metadata like file names, must never be implicitly trusted when constructing backend paths.
**Prevention:** Always sanitize user input used in file paths (e.g., using a regex like `replace(/[^a-zA-Z0-9.-]/g, '_')`) before using it in storage operations.
