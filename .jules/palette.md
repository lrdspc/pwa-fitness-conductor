## 2024-05-24 - Dynamic ARIA labels for repetitive action buttons
**Learning:** Repetitive action buttons within mapped lists or tables (e.g., 'Details' buttons) need unique `aria-label` attributes derived from item-specific data (like dates or IDs). If multiple buttons on a page all say "DETALHES" or "EDITAR", screen reader users cannot distinguish them out of context.
**Action:** Always dynamically generate an `aria-label` attribute (e.g., `aria-label={\`Ver detalhes da avaliação de \${new Date(entry.created_at).toLocaleDateString('pt-BR')}\`}`) when rendering repeated UI elements.
