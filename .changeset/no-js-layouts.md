---
"@developer-overheid-nl/don-register-layouts": minor
---

De `Base` layout laadt een klein extern script (geen inline script, dus bruikbaar met een strikte Content-Security-Policy) dat de klasse `js` aan `<html>` toevoegt. Nieuwe helper `normalizeSortParam` in de `helpers` subpath export zet `sort=veld:volgorde` van een sorteerformulier zonder JavaScript om naar `sortBy` en `sortOrder`.
