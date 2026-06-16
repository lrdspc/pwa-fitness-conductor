## 2024-06-16 - Add Unique ARIA Labels to Repetitive Action Buttons

**Learning:** Repetitive action buttons within mapped lists or tables (like a generic 'DETALHES' button in an evaluation history table) cause context issues for screen reader users because they all sound identical when read out of context.
**Action:** Always derive and append a unique `aria-label` based on item-specific data (e.g., ``aria-label={`Detalhes da avaliação de ${date}`}``) for these buttons, while preserving their generic visible text for sighted users. This perfectly satisfies the WCAG 'Label in Name' rule.
