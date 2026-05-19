## 2024-05-19 - Brutalist Design Focus Accessibility
**Learning:** The Brutalist design theme historically removes default focus outlines (`outline: none`) on interactive elements like inputs, making them inaccessible to keyboard users. Buttons and links also lack explicit focus indicators.
**Action:** Always provide a high-contrast `:focus-visible` alternative (e.g. bold outline with offset) when working with Brutalist or custom styling to maintain keyboard accessibility without compromising mouse-click aesthetics.
