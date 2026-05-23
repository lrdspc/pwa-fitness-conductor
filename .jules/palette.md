## 2024-05-23 - Accessibility for repetitive list actions
**Learning:** Repetitive action buttons within mapped lists or tables (like the "DETALHES" button for assessment history) lack context for screen reader users when read out of context. The generic visual text is insufficient.
**Action:** Always use dynamically generated, unique `aria-label` attributes derived from item-specific data (like dates, names, or IDs) for action buttons inside lists and tables to ensure screen reader accessibility.
