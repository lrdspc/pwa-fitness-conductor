## 2024-05-25 - Dynamic aria-labels for Repetitive List Actions
**Learning:** In Next.js map loops generating list UI (like workout cards, student rows, assessment tables), static link/button text like "DETALHES" or "INICIAR TREINO" creates repetitive, context-less noise for screen reader users (e.g., they just hear "Details, Details, Details").
**Action:** Always provide dynamically generated, item-specific `aria-label`s using loop data (e.g., `aria-label={"Iniciar treino: " + workout.title}`) to provide crucial context while preserving the minimalist visual design.
