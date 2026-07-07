## 2024-07-07 - Supabase query batching
**Learning:** In Next.js Server Components, multiple independent Supabase `.select()` queries are often executed sequentially, resulting in poor Time to First Byte (TTFB). Because Supabase returns `{ data, error }` objects without throwing exceptions natively, `Promise.all` can safely be used without `.throwOnError()` causing short-circuits.
**Action:** Always batch independent Supabase queries using `Promise.all` in Server Components and Actions to parallelize network requests and improve TTFB.
