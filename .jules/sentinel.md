## 2024-07-01 - Path Traversal in File Uploads
**Vulnerability:** Unsanitized file names used directly in storage paths.
**Learning:** External user input, such as file.name, was trusted implicitly when constructing backend system paths (Supabase Storage locations).
**Prevention:** Always sanitize external inputs like file names using a regex (e.g., replace(/[^a-zA-Z0-9.-]/g, '_')) to prevent path traversal and arbitrary file overwrite vulnerabilities.
