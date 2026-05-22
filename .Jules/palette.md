## 2024-05-22 - Explicit Focus Styles in Brutalist Design
**Learning:** The "Brutalist" design theme explicitly removes default focus outlines (`outline: none`) for aesthetic reasons. However, this severely damages keyboard navigation accessibility, as users have no visual indicator of where their focus is.
**Action:** Always ensure that a high-contrast `:focus-visible` alternative is provided globally or per component when using a theme that strips native browser outlines.

## 2024-05-22 - Dynamic Aria-Labels for Repetitive Actions
**Learning:** Repetitive action buttons within mapped lists or tables (like "Details" or "Start" buttons) create ambiguity for screen reader users if they all share the same generic label.
**Action:** Use dynamically generated, unique `aria-label` attributes derived from item-specific data (like titles or IDs) for action buttons within lists.
