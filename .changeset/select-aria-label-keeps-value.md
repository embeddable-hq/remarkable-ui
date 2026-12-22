---
'@embeddable.com/remarkable-ui': patch
---

Keep the selected value in the accessible name of a select or date range field named with `ariaLabel`. `aria-label` replaces the trigger's text, so `ariaLabel="Region"` announced "Region" whatever was selected. It now announces "Region Europe", as a field with a visible `label` already does.
