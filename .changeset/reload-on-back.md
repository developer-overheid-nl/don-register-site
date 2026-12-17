---
"@developer-overheid-nl/don-register-layouts": patch
---

De terugknop (en vooruitknop) laadt de pagina opnieuw voor de locatie waar je terugkeert. Voorheen veranderde alleen de URL en bleven de filters, facetten en resultaten staan op de laatste keuze, omdat `pushLocation` de locatie zonder paginaverversing aanpast. De luisteraar wordt bij het laden van de pagina geregistreerd, zodat ook twee keer terug goed gaat: na de eerste verversing beschouwt de browser de eerder toegevoegde geschiedenisitems nog als dezelfde pagina.
