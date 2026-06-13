## 2024-06-13 - Repetitive Action Buttons Need Dynamic Labels
**Learning:** In lists and tables, generic button texts like "DETALHES" or "AVALIAÇÕES & PROGRESSO" lack context for screen reader users. The visible text must be included in the `aria-label` to comply with the WCAG 2.5.3 'Label in Name' criterion (e.g., using `&` instead of `e` if the visible text uses `&`).
**Action:** Always append dynamic, item-specific data (like student names or dates) to the `aria-label` of repetitive action elements while preserving the exact visible text.
