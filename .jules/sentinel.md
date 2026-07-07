## 2024-07-07 - Fix Path Traversal in Evolution Photo Uploads
**Vulnerability:** Unsanitized user input (`file.name`) directly concatenated into the Supabase storage path in `uploadEvolutionPhoto` action.
**Learning:** Even though backend validation might seem secure due to RLS, file uploads must always sanitize user-supplied filenames before using them to construct backend paths to prevent directory traversal (`../`) and arbitrary file overwrite within the target user's namespace.
**Prevention:** Always use regex or strict filtering (e.g., `replace(/[^a-zA-Z0-9.-]/g, '_')`) on user-provided file names before appending them to any storage path.
