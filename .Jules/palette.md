## 2024-05-20 - Accessible Table Actions
**Learning:** In tables containing repetitive actions (like 'Details' buttons for each row), relying solely on visual context is insufficient for screen readers. Buttons must have unique `aria-label` attributes that include row-specific data (e.g., dates) to clearly identify their purpose and avoid confusing repetitive readouts.
**Action:** Always dynamically generate `aria-label` attributes for repetitive action buttons within mapped lists or tables, using unique identifiers from the data item (like `entry.created_at`).
