## 2026-05-21 - Dynamic aria-labels for table rows
**Learning:** Repetitive action buttons within mapped lists or tables (e.g., 'DETALHES' buttons) require dynamically generated, unique `aria-label` attributes derived from item-specific data (like dates or IDs) for proper screen reader accessibility. Otherwise, screen readers will announce the same label repeatedly, causing confusion.
**Action:** Ensure dynamic mapping loops that render buttons interpolate item-specific data into their `aria-label` attributes.
