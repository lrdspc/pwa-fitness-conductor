## 2025-01-20 - Repetitive Action Items Need Unique Aria-Labels
**Learning:** In maps/lists of items where multiple repeated actions exist (e.g. "DETALHES" or "AVALIAÇÕES & PROGRESSO"), relying only on the visible text is insufficient for screen readers as they can't distinguish the target of the button/link from context alone.
**Action:** Always derive unique `aria-label` attributes from list item data (like name, date, or title) when adding repetitive buttons or links in a list or table.
