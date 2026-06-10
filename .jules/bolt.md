## 2024-06-25 - O(1) Dictionary Lookups for Rendering

**Learning:** When rendering elements with `.map()` that require looking up relation data (like finding an exercise by ID for a workout exercise row), using `.find()` inside the map loop leads to an O(n*m) performance degradation. This gets worse as the list of available items (exercises) and rendered items (workout rows) grows.

**Action:** Replace `.find()` within rendering loops by pre-computing a lookup Dictionary/Map outside the loop or via `useMemo`. This allows O(1) direct lookups during renders, improving component performance while maintaining readability.
