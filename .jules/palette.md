## 2024-06-01 - Dynamic ARIA labels for repetitive action buttons
**Learning:** Repetitive action buttons within mapped lists or tables (e.g., 'Details' or 'Edit' buttons) are inaccessible to screen readers without context. In this application, these patterns occur frequently in historical data tables and library grids.
**Action:** Always add unique, dynamically generated `aria-label` attributes derived from item-specific data (like dates or names) when mapping repetitive action buttons to ensure screen reader users have clear context for each action.
