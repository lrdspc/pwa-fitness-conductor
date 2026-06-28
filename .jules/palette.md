## 2024-06-28 - Dynamic ARIA Labels for Repetitive Action Buttons
**Learning:** In list views where action buttons repeat the same visible text (e.g., "INICIAR TREINO" for every workout, or "EDITAR MÍDIA" for every exercise), screen reader users lose context when navigating by buttons. The application's pattern previously omitted context.
**Action:** Always derive unique `aria-label` attributes from item-specific data (like titles or names) and include the visible text within the label to comply with WCAG 'Label in Name'. Apply this pattern to all future mapped action lists.
