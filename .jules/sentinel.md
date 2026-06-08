## 2024-06-08 - Prevent Path Traversal in Storage Uploads
**Vulnerability:** The application was uploading files directly using `file.name` as part of the backend storage path without sanitization. This allows an attacker to manipulate the file name to include path traversal characters (like `../`) or write arbitrary files.
**Learning:** External user inputs, such as file names (`file.name`), must never be implicitly trusted when constructing backend system paths (like Supabase Storage locations).
**Prevention:** Always sanitize user-provided file names (e.g., using a regex like `.replace(/[^a-zA-Z0-9.-]/g, '_')`) before using them in file path construction.
