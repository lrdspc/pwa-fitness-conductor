## 2024-05-31 - Repetitive Action Buttons Accessibility
**Learning:** Repetitive action buttons within mapped lists or tables (like the 'DETALHES' button for each assessment history entry) lacked unique `aria-label`s, causing screen readers to just read 'Detalhes' repeatedly without context. This is a common accessibility issue pattern when iterating over lists of items.
**Action:** Always derive and apply a unique `aria-label` (e.g., using item-specific data like dates or IDs) to action buttons inside mapped `.map()` functions to provide proper context for screen reader users.
