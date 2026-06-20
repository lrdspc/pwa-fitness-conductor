## 2024-06-20 - Batching Supabase Queries
**Learning:** Batching independent Supabase queries via `Promise.all` improves Time to First Byte (TTFB). Since Supabase `.select()` natively returns `{ data, error }` instead of throwing exceptions, `Promise.all` safely resolves the entire array without short-circuiting, even if one query encounters an error (unless `.throwOnError()` is explicitly called).
**Action:** Always wrap independent, sequential database queries in server components and actions using `Promise.all` to execute them concurrently and improve performance.
