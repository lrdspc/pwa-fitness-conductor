## 2026-05-24 - Dynamic ARIA labels for repetitive actions
**Learning:** Repetitive action buttons within mapped lists or tables must use dynamically generated, unique `aria-label` attributes derived from item-specific data (like dates or IDs) for screen reader accessibility to avoid ambiguous and repetitive readout.
**Action:** Always check mapping loops that render interactive elements (buttons, links) to ensure they have unique, descriptive `aria-label` attributes.
