## 2024-05-19 - Batching Supabase Queries for TTFB
**Learning:** In Next.js server components, making multiple sequential calls to Supabase (e.g., `await supabase.from(...).select(...)`) creates a network waterfall, significantly delaying Time to First Byte (TTFB). Since Supabase `.select()` returns a `{ data, error }` object natively without throwing, they can be safely batched.
**Action:** When fetching independent data entities on a page, always batch the Supabase queries using `Promise.all` rather than awaiting them sequentially.
