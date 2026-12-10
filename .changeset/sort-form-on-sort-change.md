---
"@developer-overheid-nl/don-register-components": minor
---

SortForm heeft een nieuwe prop `onSortChange`. Als deze is opgegeven, wordt het formulier niet meer verstuurd bij een andere keuze, maar wordt de gekozen `SortOption` doorgegeven aan de aanroeper (bijvoorbeeld om een store bij te werken). Zonder `onSortChange` blijft het gedrag gelijk. De keuze in de lijst volgt daarnaast wijzigingen van `sortBy` en `sortOrder` na de eerste render.
