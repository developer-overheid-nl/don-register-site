---
"@developer-overheid-nl/don-register-components": minor
---

Het filterformulier, het sorteerformulier en de zoekbare filters zijn bruikbaar zonder JavaScript. De filterknop van `FacetFiltersForm` is zonder JavaScript (en zonder `onApply`) altijd zichtbaar. `SortForm` heeft een verzendknop, die alleen zonder JavaScript zichtbaar is, en stuurt de keuze als `sort=veld:volgorde` mee. In een zoekbaar filter (`SearchSelectFilter`) staan zonder JavaScript alle opties in de lijst. De stijlen herkennen JavaScript aan de klasse `js` op `<html>`; zonder die klasse blijft de terugvaloptie zichtbaar.
