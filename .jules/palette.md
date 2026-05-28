## 2024-05-24 - Dynamic ARIA labels for repetitive actions in lists/tables
**Learning:** Repetitive action buttons (like "DETALHES" or "Edit") within mapped lists or tables lose their context for screen reader users because all buttons have the same visible text, making them indistinguishable when navigating by buttons.
**Action:** Always add dynamically generated, unique `aria-label` attributes to repetitive action buttons, deriving context from the specific item's data (like `Ver detalhes da avaliação de [data]`).
