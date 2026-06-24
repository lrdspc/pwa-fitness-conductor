## 2025-02-13 - Prevent Path Traversal in Storage
**Vulnerability:** External user input (`file.name`) from file uploads was used directly to construct backend system paths in Supabase Storage.
**Learning:** This allowed potential path traversal or arbitrary file overwrite vulnerabilities since the filename was implicitely trusted.
**Prevention:** Always sanitize external filenames (e.g. using `.replace(/[^a-zA-Z0-9.-]/g, '_')`) before using them in any backend operations or paths.
