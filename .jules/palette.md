## 2024-06-02 - Repetitive Action Buttons Accessibility
**Learning:** Repetitive action buttons within mapped lists or tables (like "DETALHES" in assessment histories) create confusing experiences for screen reader users when they don't have context, resulting in hearing "Detalhes, botão" repeatedly without knowing which item it refers to.
**Action:** Always generate unique `aria-label` attributes dynamically for repetitive action buttons by referencing row-specific data (e.g., date, item name, or ID).
