## 2025-01-29 - Unique ARIA labels for repetitive action buttons
**Learning:** Repetitive action buttons within mapped lists (like "DETALHES" or "AVALIAÇÕES & PROGRESSO") lack context for screen reader users, making it impossible to know which item the action applies to.
**Action:** Always apply dynamically generated, unique `aria-label` attributes derived from item-specific data (like names or dates) to repetitive action buttons within `.map()` loops.
