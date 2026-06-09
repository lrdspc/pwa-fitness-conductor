## 2025-05-19 - Repetitive Action Buttons using Mapped Data
**Learning:** In tables or lists where similar action buttons exist (e.g. "DETALHES" or "AVALIAÇÕES & PROGRESSO"), relying only on the visible text creates an accessibility barrier since screen readers read duplicate "Details" for different contexts.
**Action:** Always append context-specific data derived from the mapped item (e.g. `entry.created_at` or `student.full_name`) to the visible text in a dynamic `aria-label` to satisfy WCAG 'Label in Name' while retaining uniqueness.
