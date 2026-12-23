---
"@developer-overheid-nl/proprietary-example": minor
"@developer-overheid-nl/proprietary-don": minor
"@developer-overheid-nl/don-register-layouts": patch
---

Eigen thema voor de design tokens: nieuwe export `@developer-overheid-nl/proprietary/theme`. `proprietary-don` start vanuit het `lintblauw`-thema van de Rijkshuisstijl Community en zet het groene primaire palet en de knoppen terug, zodat formulierranden, accordeons en andere elementen blauw blijven (design-tokens 18.1 maakte ze groen). `proprietary-example` levert het ongewijzigde `groen`-thema. `Base` laadt nu `@developer-overheid-nl/proprietary/theme` in plaats van het `groen`-thema rechtstreeks; een eigen `proprietary`-package moet deze export bieden.
