## 2026-06-21 - Path Traversal Vulnerability in File Uploads
**Vulnerability:** External user input `file.name` was implicitly trusted when constructing the backend file path for Supabase Storage (`const fileName = \`${user.id}/${Date.now()}_${file.name}\`;`).
**Learning:** This exposes the application to path traversal or arbitrary file overwrite vulnerabilities if a malicious user crafts a file name with `../` or other unexpected characters.
**Prevention:** Always sanitize external inputs such as file names using a regex like `replace(/[^a-zA-Z0-9.-]/g, '_')` before incorporating them into backend system paths.
