## 2024-06-11 - Path Traversal Vulnerability in File Uploads
**Vulnerability:** External user input (`file.name`) was implicitly trusted when constructing backend system paths (Supabase Storage locations) in `src/app/actions/assessment-actions.ts`.
**Learning:** File names provided by users can contain directory traversal characters (`../`) or special characters, allowing arbitrary file overwrites or uploads outside intended directories if not sanitized before use.
**Prevention:** Always sanitize external file names using a strict regex (e.g., `replace(/[^a-zA-Z0-9.-]/g, "_")`) before incorporating them into file paths or storage keys.
