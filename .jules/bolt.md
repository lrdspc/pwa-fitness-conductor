## 2024-10-25 - Avoid O(n) lookups in render loops

**Learning:** This codebase sometimes performs O(N) array `.find()` operations inside mapping loops. For nested relations (e.g., finding exercise details for multiple exercises in a workout), this results in O(N*M) rendering complexity, causing unnecessary re-render overhead.
**Action:** When mapping over items that need to fetch related data from another list, pre-compute a lookup Map or Dictionary using `useMemo` to ensure O(1) lookups during re-renders, reducing time complexity to O(N+M).
