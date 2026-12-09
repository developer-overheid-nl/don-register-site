---
"@developer-overheid-nl/don-register-components": patch
"@developer-overheid-nl/api-register": patch
"@developer-overheid-nl/oss-register": patch
---

De filterkolom crasht niet meer als een zoek- of filteropdracht geen resultaten geeft. De API laat `options` dan weg, en `SearchSelectFilter` deed `facet.options.filter(...)` zonder fallback. Het component en `getSelectedFilters` gaan nu uit van een lege lijst, en `options` is in de filtertypes optioneel.
