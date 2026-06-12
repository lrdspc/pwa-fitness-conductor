## 2024-05-24 - Contextual Aria Labels in Lists
**Learning:** Repetitive action buttons within mapped lists or tables (e.g., 'Details' buttons) must use dynamically generated, unique `aria-label` attributes derived from item-specific data (like dates or IDs) for screen reader accessibility, ensuring WCAG 'Label in Name' compliance by including the visible text.
**Action:** When adding repetitive action buttons in lists or tables, dynamically attach context (like IDs or dates) to their `aria-label` while keeping the visible label text within it.
