## 2024-05-18 - Optimized React Render Loops
**Learning:** Found an `O(n)` array `.find()` operation being used inside a `.map()` render loop in `src/app/dashboard/trainer/WorkoutBuilder.tsx`. This is a codebase-specific performance pattern/anti-pattern that can cause excessive rendering times when datasets (like `exercises`) grow large.
**Action:** Replaced the `.find()` calls inside loops with an `O(1)` pre-computed `Map` using `useMemo()`. Always check render loops for expensive `O(n)` lookups and switch to `O(1)` Map access to follow the established optimization pattern.
