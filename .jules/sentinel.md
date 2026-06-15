## 2024-10-27 - Path Traversal in File Uploads
**Vulnerability:** Found un-sanitized use of `file.name` directly in backend storage path generation within `uploadEvolutionPhoto` in `src/app/actions/assessment-actions.ts`.
**Learning:** External user input, such as file names (`file.name`), was trusted implicitly. This could lead to path traversal or arbitrary file overwrite vulnerabilities if an attacker sends a crafted filename like `../../malicious.js`.
**Prevention:** Always sanitize external file names using a regex like `replace(/[^a-zA-Z0-9.-]/g, '_')` to restrict allowed characters before using them in file system paths or storage keys.
