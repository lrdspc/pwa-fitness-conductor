## 2024-05-24 - Dynamic ARIA Labels in Lists and Tables
**Learning:** Repetitive action buttons within mapped lists or tables (e.g., 'Details' or 'Edit' buttons) present significant accessibility barriers to screen reader users if they all have the exact same visible label text. The context is often lost when a screen reader navigates from button to button.
**Action:** When creating repetitive buttons within `.map()` loops, always use dynamically generated, unique `aria-label` attributes derived from item-specific mapping data (e.g., `aria-label={\`Detalhes da avaliação de \${date}\`}`).
