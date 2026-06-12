## 2025-02-27 - Prevent Path Traversal in File Uploads
**Vulnerability:** Arbitrary file overwrite / path traversal in `uploadEvolutionPhoto` due to implicitly trusting `file.name` from user input to construct Supabase Storage locations.
**Learning:** External user input, such as file names, must never be implicitly trusted when constructing backend system paths. By supplying a specially crafted filename like `../../../some/other/file.ext`, a malicious user might be able to overwrite arbitrary files or access unintended paths.
**Prevention:** Always sanitize filenames from user input using a regex (e.g. `replace(/[^a-zA-Z0-9.-]/g, '_')`) to strip directory traversal characters and ensure the file is saved strictly within the intended storage location.
