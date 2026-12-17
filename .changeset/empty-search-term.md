---
"@developer-overheid-nl/don-register-components": patch
"@developer-overheid-nl/don-register-layouts": patch
---

Een lege zoekterm (`q=`) telt als geen zoekterm: `FilterBadges` toont geen lege badge meer en `getFilterQuery` neemt geen lege `q` over.
