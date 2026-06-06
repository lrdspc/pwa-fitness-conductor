## 2024-06-06 - Path Traversal in File Uploads
**Vulnerability:** Path traversal in `uploadEvolutionPhoto` where user input (`file.name`) was used directly in constructing the storage file name, which could allow files to be uploaded to unintended locations or overwrite files.
**Learning:** External user input, even file names, must never be implicitly trusted when constructing backend system paths or identifiers.
**Prevention:** Sanitize file names using a regex `replace(/[^a-zA-Z0-9.-]/g, '_')` to remove path separators and potentially dangerous characters before interacting with the storage layer.
