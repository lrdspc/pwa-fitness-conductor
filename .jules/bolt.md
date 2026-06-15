## 2025-06-15 - Array Lookups in Render Loops
**Learning:** Found a common anti-pattern where `Array.prototype.find()` is used inside rendering loops, specifically `workoutExercises.map()`. This results in an O(n*m) complexity on every re-render.
**Action:** Replace `Array.find()` inside maps with `useMemo` that pre-calculates an O(1) Map lookup object for faster relationship resolution during list rendering.
