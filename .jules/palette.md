## 2024-07-04 - Dynamic ARIA labels for table buttons
**Learning:** Repetitive action buttons (like "DETALHES") in data tables require dynamically generated ARIA labels derived from row-specific data (e.g., dates) to be accessible. Simply relying on the surrounding table context is insufficient for users navigating by form controls.
**Action:** When creating new data tables or lists with repetitive action buttons, proactively ensure that unique, context-aware `aria-label` attributes are included during the initial implementation.
