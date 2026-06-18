## 2024-06-18 - Repetitive Action Buttons in Mapped Lists
**Learning:** The application uses "DETALHES" and "AVALIAÇÕES & PROGRESSO" buttons repetitively inside mapped lists of tables without context.
**Action:** Always verify if a button mapped over items requires dynamically setting the `aria-label` with item-specific information to ensure screen readers can uniquely identify which item the button corresponds to, but keeping the original visible text inside.
