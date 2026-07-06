## 2024-05-30 - Path Traversal in File Uploads
**Vulnerability:** Unsanitized file name (`file.name`) used to construct a Supabase storage path in `uploadEvolutionPhoto`, allowing for path traversal or arbitrary file overwrite.
**Learning:** External user input, including file names, must never be implicitly trusted when constructing backend paths.
**Prevention:** Always sanitize file names (e.g., using a regex like `replace(/[^a-zA-Z0-9.-]/g, '_')`) before using them in storage locations.
