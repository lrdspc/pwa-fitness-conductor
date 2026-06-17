## 2024-05-15 - [Path Traversal in Evolution Photo Upload]
**Vulnerability:** In `uploadEvolutionPhoto` in `src/app/actions/assessment-actions.ts`, the file name from `formData.get(photo) as File` was used directly to construct the storage path (`${user.id}/${Date.now()}_${file.name}`). This allows a path traversal vulnerability where an attacker could provide a `file.name` containing `../` to overwrite arbitrary files in the `evolution-photos` storage bucket outside their designated user directory.
**Learning:** External user input, including file names, should never be trusted implicitly when constructing file paths or backend system paths.
**Prevention:** Sanitize user input (e.g., using `file.name.replace(/[^a-zA-Z0-9.-]/g, _)`) before using it in file paths to prevent path traversal.
