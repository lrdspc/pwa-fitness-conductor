## 2025-02-14 - Fix Path Traversal in File Uploads
**Vulnerability:** Unsanitized file names (from `file.name`) were used directly to construct file paths in Supabase Storage uploads.
**Learning:** External user input, including file names, must never be implicitly trusted when constructing backend system paths. This can lead to path traversal vulnerabilities and arbitrary file overwrites.
**Prevention:** Always sanitize file names (e.g., using a regex like `replace(/[^a-zA-Z0-9.-]/g, '_')`) before using them in storage paths or file system operations.
