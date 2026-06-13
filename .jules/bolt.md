## 2024-06-13 - Batching Supabase Queries
**Learning:** Independent Supabase queries in server components cause waterfall loading, increasing Time to First Byte (TTFB). Since Supabase `.select()` returns `{ data, error }` without throwing exceptions (unless `.throwOnError()` is called), `Promise.all` can safely resolve arrays of queries without short-circuiting on individual errors.
**Action:** When multiple independent queries are needed in a server component or action, always wrap them in a `Promise.all` array to execute them concurrently, reducing total execution time.
