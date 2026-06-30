## 2025-05-16 - Prevent Path Traversal in File Uploads
**Vulnerability:** File names from user uploads (`file.name`) were used directly to construct storage paths (`${user.id}/${Date.now()}_${file.name}`) in `uploadEvolutionPhoto`.
**Learning:** This is a critical security vulnerability. An attacker could craft a malicious file name (e.g., `../../../etc/passwd` or `../some-other-dir/file.txt`) which could allow them to write files to arbitrary locations in the Supabase storage bucket, potentially overwriting critical files or gaining unauthorized access.
**Prevention:** Always sanitize external user input, especially file names, before using them in file system paths or storage keys. Use a regex to allow only safe characters, e.g., `file.name.replace(/[^a-zA-Z0-9.-]/g, '_')`.
