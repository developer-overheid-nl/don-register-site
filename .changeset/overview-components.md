---
"@developer-overheid-nl/don-register-components": minor
---

Nieuwe componenten voor het overzicht, zonder afhankelijkheid van een store of Astro: `FacetFiltersForm` (filterformulier dat met `onApply` de filters na een korte pauze toepast zonder het formulier te versturen, en met `getFilters` de facetten ververst; zonder die props blijft het een gewoon GET-formulier), `ResultsHeading` en `FilterBadges` (kop met huidige filters, zoekterm en aantal resultaten), `ItemsList` (kaartenlijst met laad-, fout- en lege toestand) en de hook `useItemsAction` om de items te verversen bij een andere query.
