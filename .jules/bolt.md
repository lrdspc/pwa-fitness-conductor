## 2024-05-19 - Batching Independent Database Queries
**Learning:** Sequential independent database queries (e.g., Supabase `.select()` calls) in Next.js Server Components create a waterfall effect, unnecessarily delaying rendering and increasing Time to First Byte (TTFB).
**Action:** Always identify independent data fetching operations within server components and actions and batch them together using `Promise.all` to fetch data concurrently.
