## 2024-10-24 - Path Traversal in Storage Uploads
**Vulnerability:** Unsanitized user input (`file.name`) was used directly in constructing backend Supabase Storage paths.
**Learning:** External file names cannot be trusted as they can contain path traversal characters (like `../`) that could allow arbitrary file overwrite in storage buckets.
**Prevention:** Always sanitize user-provided file names using a strict regex (e.g., `replace(/[^a-zA-Z0-9.-]/g, '_')`) before using them in storage paths.