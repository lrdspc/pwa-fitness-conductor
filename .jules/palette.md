## 2024-06-14 - Unique ARIA labels for repetitive action buttons in mapped lists
**Learning:** Repetitive action buttons within mapped lists or tables (e.g., 'DETALHES' or 'AVALIAÇÕES & PROGRESSO') lack sufficient context for screen reader users if they all have identical labels.
**Action:** Always provide dynamically generated, unique `aria-label` attributes derived from item-specific data (like dates or IDs) for such repetitive buttons, ensuring compliance with the WCAG 'Label in Name' rule by including the original visible text.
