---
"@developer-overheid-nl/don-register-components": minor
"@developer-overheid-nl/don-register-layouts": patch
"@developer-overheid-nl/don-register-locales": patch
---

Een filteroptie of geselecteerd filter zonder resultaten wordt doorgestreept: het label van `AmountLabel` (filteropties en switches, het aantal "(0)" blijft zichtbaar) en de badge in `FilterBadges`. De `ToggleFilter` geeft een onbekend aantal niet meer door als 0. Een badge heeft voor schermlezers de tekst "(geen resultaten)". `getSelectedFiltersMap` geeft met labels het aantal (`count`) van de geselecteerde waarde mee als derde element van `[waarde, label, count]` (type `SelectedValue`).
