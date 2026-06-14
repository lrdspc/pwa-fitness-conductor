## 2024-05-24 - Pre-compute Lookup Maps for Renders
**Learning:** In React functional components mapping over relations (like workout exercises linking to their exercise metadata), using `[].find()` on the relations array for each item inside the render `.map()` loop leads to an O(N*M) time complexity operation, causing rendering to be needlessly expensive.
**Action:** Always pre-compute a dictionary/lookup `Map` outside the render `.map()` loop using `useMemo()`. This changes the complexity inside the render loop to `O(1)`, improving the overall operation from `O(N*M)` to `O(N)`.
