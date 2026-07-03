## 2024-07-03 - Path Traversal via Unsanitized Filename Uploads
**Vulnerability:** Filenames from user uploads (`file.name`) were used directly to construct storage paths, allowing arbitrary file overwrite or path traversal via maliciously crafted filenames.
**Learning:** External inputs, including file names, cannot be implicitly trusted and must be sanitized before being used in backend file paths or database operations.
**Prevention:** Always use regex or validation functions to sanitize user-provided file names before they interact with file storage APIs.
