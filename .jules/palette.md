## 2026-05-26 - Dynamic ARIA Labels for Action Buttons
**Learning:** Repetitive action buttons within mapped lists or tables (like the 'DETALHES' button in assessment history) lack context for screen readers when they all have the same text.
**Action:** Use dynamically generated, unique `aria-label` attributes derived from item-specific data (like dates or IDs) to provide clear context for screen reader users when implementing repetitive actions.
