---
"@developer-overheid-nl/don-register-components": patch
---

`options` is nu optioneel in de types van de multi-, single- en search-select filters (`MultiSelectFilterData`, `SingleSelectFilterData`, `SearchSelectFilterData`), omdat de API deze weglaat als een facet geen waarden heeft. SearchSelectFilter crasht daardoor niet meer bij een zoekopdracht zonder resultaten.
