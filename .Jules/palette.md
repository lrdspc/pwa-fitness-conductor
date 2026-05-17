## 2024-05-18 - Missing Focus Indicators due to Brutalist Outline overrides
**Learning:** In highly customized design systems (like the "Brutalist" theme here), standard focus outlines are often removed globally (`outline: none` on inputs). If a robust `:focus-visible` fallback is not explicitly defined, it creates a severe keyboard accessibility violation where users cannot tell which element has focus.
**Action:** Always verify that custom components or global resets that remove default outlines also provide a high-contrast `:focus-visible` alternative that fits the design language.
