## 2024-06-25 - Path Traversal Vulnerability in File Upload
**Vulnerability:** File uploads directly used `file.name` from formData without sanitization to construct the storage path in Supabase.
**Learning:** Using unsanitized user-controlled file names allows an attacker to manipulate the file path (e.g. using `../`) which can lead to path traversal or arbitrary file overwrite vulnerabilities.
**Prevention:** Always sanitize external user input, such as file names (`file.name`), using a strict allowlist regex (e.g. `replace(/[^a-zA-Z0-9.-]/g, '_')`) before using it in backend system paths.
