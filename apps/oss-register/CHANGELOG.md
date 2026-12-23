# @developer-overheid-nl/oss-register

## 3.3.2

### Patch Changes

- c5cc2e4: Astro bijgewerkt naar 7.5.2, met `@astrojs/node` 11.2.1 (beveiligingsfix voor percent-gecodeerde padsegmenten), `@astrojs/mdx` 8.2.0, `@astrojs/react` 7.1.10 en `@astrojs/markdown-satteri` 0.5.0.
- Updated dependencies [eff8df6]
- Updated dependencies [b69356b]
- Updated dependencies [6f98dc0]
  - @developer-overheid-nl/don-register-components@2.0.0
  - @developer-overheid-nl/don-register-layouts@3.0.0

## 3.3.1

### Patch Changes

- Updated dependencies [8a89411]
- Updated dependencies [fe88df9]
- Updated dependencies [fe88df9]
- Updated dependencies [8a89411]
- Updated dependencies [e6443ae]
- Updated dependencies [e6443ae]
- Updated dependencies [c2a7bf3]
- Updated dependencies [c2a7bf3]
- Updated dependencies [582195a]
- Updated dependencies [8a89411]
- Updated dependencies [8a89411]
- Updated dependencies [0a1f426]
  - @developer-overheid-nl/don-register-components@1.9.0
  - @developer-overheid-nl/don-register-layouts@2.4.0

## 3.3.0

### Minor Changes

- af0b026: AI-skills en Initiatieven toegevoegd aan het hoofdmenu, gelijk aan developer.overheid.nl.

### Patch Changes

- Updated dependencies [de35450]
  - @developer-overheid-nl/don-register-components@1.8.1
  - @developer-overheid-nl/don-register-layouts@2.3.1

## 3.2.0

### Minor Changes

- b5568ca: Repositories met forktype `MIRROR` krijgen in het overzicht een eigen icoon (`mirror-fork-inline`) en een eigen tooltip ("mirror (fork)").
  
  - Nieuw icoon `mirror-fork-inline` in de DON- en Tabler-sprites.
  - Nieuwe vertaling `components.fork_MIRROR`.
- 1a2903f: Scandata van repositories getoond in het OSS-register. De detailpagina krijgt een scan-sectie met status, score, aantal checks (fouten, waarschuwingen en hints), pakketten en package managers, een lijst met bevindingen en een accordeon met de gevonden definitiebestanden. Het overzicht toont de score per repository.

### Patch Changes

- Updated dependencies [1a2903f]
- Updated dependencies [1a2903f]
- Updated dependencies [1a2903f]
- Updated dependencies [1a2903f]
- Updated dependencies [1a2903f]
- Updated dependencies [b2156ed]
- Updated dependencies [b2156ed]
- Updated dependencies [b2156ed]
- Updated dependencies [f298d5c]
- Updated dependencies [9da217c]
- Updated dependencies [252b932]
- Updated dependencies [b5568ca]
- Updated dependencies [1a2903f]
  - @developer-overheid-nl/don-register-components@1.8.0
  - @developer-overheid-nl/don-register-layouts@2.3.0

## 3.1.1

### Patch Changes

- Updated dependencies [afbcd81]
  - @developer-overheid-nl/don-register-layouts@2.2.0

## 3.1.0

### Minor Changes

- c6dcdfe: Add "Evenementen" link to the "Overig" footer section in api-, oss- and schema-register.

### Patch Changes

- Updated dependencies [fbc3ac4]
- Updated dependencies [fbc3ac4]
- Updated dependencies [fbc3ac4]
- Updated dependencies [fbc3ac4]
- Updated dependencies [1605813]
  - @developer-overheid-nl/don-register-components@1.7.0
  - @developer-overheid-nl/don-register-layouts@2.1.1

## 3.0.0

### Major Changes

- 845eff1: Remove "Communities" section from app.config.ts in api-, oss- and schema-register.

### Minor Changes

- 9fcdd6e: Show the code.overheid.nl icon for repositories hosted on code.overheid.nl, and match repository providers on the hostname instead of the full URL.

### Patch Changes

- 476c880: Replace `parse-link-header` with a TypeScript port (`parseLinkHeader`) that does not need Node's `url.parse`, and remove the `PARSE_LINK_HEADER_*` env workaround from the apps. Query parameters that appear more than once in a link URL are returned as an array; `parseHeaders` uses the first value when `page` or `perPage` is repeated.
- Updated dependencies [476c880]
  - @developer-overheid-nl/don-register-layouts@2.1.0
  - @developer-overheid-nl/don-register-components@1.6.2

## 2.3.1

### Patch Changes

- Updated dependencies [54d183b]
  - @developer-overheid-nl/don-register-components@1.6.1
  - @developer-overheid-nl/don-register-layouts@2.0.2

## 2.3.0

### Minor Changes

- fe3b5a0: Meta descriptions en social images toegevoegd. Detailpagina's laten nu de summary of short description zien.
- 02e66ef: Upgraded Astro to 7.3
  - Met deze upgrade draaien de websites op de laatste versie van Astro.
  Dit betekent dat we gebruik kunnen maken van nieuwe caching features en performance verbeteringen.
  - Title toegevoegd aan de `favicon.svg` (Biome linting rule).
- 812b070: Intro op de overzichtspagina omgezet naar MDX, met een `ButtonAction` als call to action voor het toevoegen van API's, repositories en schema's.

### Patch Changes

- 8c3196b: fix: update GitHub link in app configuration to point to the organization
- Updated dependencies [812b070]
  - @developer-overheid-nl/don-register-components@1.6.0
  - @developer-overheid-nl/don-register-layouts@2.0.1

## 2.2.0

### Minor Changes

- 2eb8237: Add a generic sorting form and enable sorting by the supported fields in the API Register and Open Source Register.

### Patch Changes

- Updated dependencies [2eb8237]
  - @developer-overheid-nl/don-register-components@1.5.0
  - @developer-overheid-nl/don-register-layouts@1.2.4

## 2.1.4

### Patch Changes

- Updated dependencies [ffd6c71]
  - @developer-overheid-nl/don-register-components@1.4.0
  - @developer-overheid-nl/don-register-layouts@1.2.3

## 2.1.3

### Patch Changes

- 13298ee: Add a Cypress e2e setup with separate smoke tests for the API and OSS registers.

## 2.1.2

### Patch Changes

- 87011bc: Show archived repository indicators and a warning banner on archived repository detail pages.
- 50bae33: Hernoem "OSS-register" naar "Open Source Register" zodat het makkelijker herkenbaar is
- Updated dependencies [9d30474]
  - @developer-overheid-nl/don-register-components@1.3.2
  - @developer-overheid-nl/don-register-layouts@1.2.2

## 2.1.1

### Patch Changes

- e5f0a52: Keep the publiccode filter state explicit in the OSS register.
  Toggle filters now preserve both `true` and `false` values in the query string, and selected filter badges correctly toggle the publiccode filter instead of removing it.
- 0f983ad: Upgraded Astro to 6.4.2
- Updated dependencies [d8a39db]
- Updated dependencies [e5f0a52]
- Updated dependencies [0f983ad]
  - @developer-overheid-nl/don-register-components@1.3.1
  - @developer-overheid-nl/don-register-layouts@1.2.1

## 2.1.0

### Minor Changes

- 4d320fc: Eerste- en laatste pagina-knoppen en twee paginaknoppen voor en na huidige toegevoegd bij paginering.
- 817ee0f: Nieuwe filter mogelijkheden:
  - Link om alle filters te verwijderen
  - Link om zoekterm te verwijderen
  - Labels van de categorieen toegevoegd

### Patch Changes

- a3c5408: Zoeken maakt nu gebruik van de list/filter-endpoints zodat filter- en zoektermen gecombineerd gebruikt kunnen worden.
- Updated dependencies [4d320fc]
- Updated dependencies [4521021]
- Updated dependencies [817ee0f]
  - @developer-overheid-nl/don-register-components@1.3.0
  - @developer-overheid-nl/don-register-layouts@1.2.0

## 2.0.1

### Patch Changes

- dc92fd1: Improve docs on adding repositories to the register

## 2.0.0

### Major Changes

- b404400: Nieuwe Filters:

  - Nieuwe facet filter toegevoegd
    - vanuit nieuw `filters`-endpoint
    - gebruik van nieuwe componenten
    - client-side updates van filters bij selectie (onChange)
  - Nieuwe informatie op de detailpagina

    - uit de publiccode.yml van repositories
    - info over fork, type of dat url in publiccode mogelijk niet klopt

  - Nieuw PillBadges in overview- en detailpagina
  - Oude organisatie-filters verwijderd

  - Nieuwe translation keys toegevoegd

### Minor Changes

- 4bc38b3: Removed deprecated pageTitle from PiwikPro component, added customEvent for (filtered) Overview pages

### Patch Changes

- b404400: Updated Typescript schema's
- 3aca994: Upgraded Astro to version 6
- a7a1405: Small bugfixes, server error details in action, future test file setup
- 55e64bb: Bump the astro packages with 2 updates
- Updated dependencies [b404400]
- Updated dependencies [b404400]
- Updated dependencies [4bc38b3]
- Updated dependencies [a7a1405]
  - @developer-overheid-nl/don-register-layouts@1.1.0
  - @developer-overheid-nl/don-register-components@1.2.0

## 1.1.0

### Minor Changes

- 216e52a: 196 publiccodeyml pill badges toevoegen

  Small fixes: removed some old keys used in earlier responses

- 804dc03: Piwik Pro added.
  - Piwik (statistiek.rijksoverheid.nl) analytics tracking on the register sites.
  - Added configuration and components necessary for analytics.
  - Updated `ApiKeyForm` component to report submissions to analytics.
  - Bumped three packages by a minor version to accommodate the new feature.
  - Removed unused Matomo code from the layouts package.

### Patch Changes

- 4447980: Updated dependencies

  Removed standalone postcss.config.cjs files from apps (integrated into astro.config.mjs)

- f7034b9: Updated dependencies:
  - @rijkshuisstijl-community/components-css
  - @rijkshuisstijl-community/components-react
- Updated dependencies [4447980]
- Updated dependencies [804dc03]
- Updated dependencies [804dc03]
- Updated dependencies [f7034b9]
- Updated dependencies [ded15aa]
  - @developer-overheid-nl/don-register-components@1.1.0
  - @developer-overheid-nl/don-register-layouts@1.0.2

## 1.0.0

### Major Changes

- 41ab3e5: Formulier om API-key aan te vragen toegevoegd
  - In app `api-register` is een formulier toegevoegd waarmee gebruikers een API-sleutel kunnen aanvragen.
  - In app `oss-register` links toegevoegd naar de API-key aanvraag

### Patch Changes

- Updated dependencies [d8d2e78]
- Updated dependencies [3b4f506]
- Updated dependencies [8dde9ed]
- Updated dependencies [8dde9ed]
  - @developer-overheid-nl/don-register-components@1.0.0
  - @developer-overheid-nl/don-register-layouts@1.0.0
