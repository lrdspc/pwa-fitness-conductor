## 2026-05-30 - Optimize O(N) lookup in WorkoutBuilder.tsx
**Learning:** Found O(N) array lookup inside a render loop using `exercises.find` to render exercise thumbnails for selected exercises in a form. The codebase performance pattern correctly identifies this as something to memoize using useMemo for O(1) lookups.
**Action:** Replaced `.find()` in render loop with a memoized `exerciseMap` dictionary.
