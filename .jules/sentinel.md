## 2024-05-18 - Fix path traversal in file upload
**Vulnerability:** User-provided `file.name` was directly used in the Supabase Storage destination path inside `uploadEvolutionPhoto` without sanitization. An attacker could potentially upload a file named `../../some_other_path/malicious.js` and overwrite arbitrary files in the storage bucket.
**Learning:** External user input, such as file names (`file.name`), must never be implicitly trusted when constructing backend system paths (like Supabase Storage locations).
**Prevention:** Always sanitize user-provided file names using a strict regex (e.g., `replace(/[^a-zA-Z0-9.-]/g, '_')`) before using them in file path construction.
