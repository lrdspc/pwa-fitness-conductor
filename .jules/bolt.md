## 2024-06-01 - O(N) Array Lookups in Render Loops
**Learning:** Found a common performance anti-pattern where `array.find()` was being used inside a `.map()` during component render to match relation IDs. This results in an O(N*M) time complexity during render, which can severely lag the UI as datasets grow.
**Action:** When mapping relational lists in components, preemptively look for O(n) lookups inside the loop and refactor them by pre-computing a lookup dictionary `Record<string, T>` via `useMemo` so render lookups are O(1).
