# @developer-overheid-nl/api-register

## 2.2.2

### Patch Changes

- 8a80ec0: altcha bijgewerkt naar 3.9.0: betere toegankelijkheid van de codevraag (contrast, focus in de modal, schermlezer-meldingen). De ondersteunde browsers zijn nu Chrome/Edge 107+, Firefox 104+ en Safari 15.4+.
- c5cc2e4: Astro bijgewerkt naar 7.5.2, met `@astrojs/node` 11.2.1 (beveiligingsfix voor percent-gecodeerde padsegmenten), `@astrojs/mdx` 8.2.0, `@astrojs/react` 7.1.10 en `@astrojs/markdown-satteri` 0.5.0.
- Updated dependencies [eff8df6]
- Updated dependencies [b69356b]
- Updated dependencies [6f98dc0]
  - @developer-overheid-nl/don-register-components@2.0.0
  - @developer-overheid-nl/don-register-layouts@3.0.0

## 2.2.1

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

## 2.2.0

### Minor Changes

- af0b026: AI-skills en Initiatieven toegevoegd aan het hoofdmenu, gelijk aan developer.overheid.nl.

### Patch Changes

- Updated dependencies [de35450]
  - @developer-overheid-nl/don-register-components@1.8.1
  - @developer-overheid-nl/don-register-layouts@2.3.1

## 2.1.2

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

## 2.1.1

### Patch Changes

- Updated dependencies [afbcd81]
  - @developer-overheid-nl/don-register-layouts@2.2.0

## 2.1.0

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

## 2.0.0

### Major Changes

- 845eff1: Remove "Communities" section from app.config.ts in api-, oss- and schema-register.

### Patch Changes

- 476c880: Replace `parse-link-header` with a TypeScript port (`parseLinkHeader`) that does not need Node's `url.parse`, and remove the `PARSE_LINK_HEADER_*` env workaround from the apps. Query parameters that appear more than once in a link URL are returned as an array; `parseHeaders` uses the first value when `page` or `perPage` is repeated.
- Updated dependencies [476c880]
  - @developer-overheid-nl/don-register-layouts@2.1.0
  - @developer-overheid-nl/don-register-components@1.6.2

## 1.6.1

### Patch Changes

- Updated dependencies [54d183b]
  - @developer-overheid-nl/don-register-components@1.6.1
  - @developer-overheid-nl/don-register-layouts@2.0.2

## 1.6.0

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

## 1.5.0

### Minor Changes

- 2eb8237: Add a generic sorting form and enable sorting by the supported fields in the API Register and Open Source Register.

### Patch Changes

- Updated dependencies [2eb8237]
  - @developer-overheid-nl/don-register-components@1.5.0
  - @developer-overheid-nl/don-register-layouts@1.2.4

## 1.4.3

### Patch Changes

- Updated dependencies [ffd6c71]
  - @developer-overheid-nl/don-register-components@1.4.0
  - @developer-overheid-nl/don-register-layouts@1.2.3

## 1.4.2

### Patch Changes

- 13298ee: Add a Cypress e2e setup with separate smoke tests for the API and OSS registers.

## 1.4.1

### Patch Changes

- 0c1e1a4: Use the API summary field for overview cards and handle null summaries defensively.
- Updated dependencies [9d30474]
  - @developer-overheid-nl/don-register-components@1.3.2
  - @developer-overheid-nl/don-register-layouts@1.2.2

## 1.4.0

### Minor Changes

- 2541ddc: Added a new RSS feed section on the api detail page

### Patch Changes

- de238a8: Show a warning banner on API detail pages when an API has the `retired` lifecycle status.
- 0f983ad: Upgraded Astro to 6.4.2
- 2d5c790: Altcha widget geüpgraded naar de laatste versie en het gebruikt nu de nieuwe v2 proof-of-work methode.
  Meerdere dependencies geüpgraded naar de laatste versies.
- Updated dependencies [d8a39db]
- Updated dependencies [e5f0a52]
- Updated dependencies [0f983ad]
  - @developer-overheid-nl/don-register-components@1.3.1
  - @developer-overheid-nl/don-register-layouts@1.2.1

## 1.3.0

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

## 1.2.1

### Patch Changes

- 373f1f5: Changed the oas checker url

## 1.2.0

### Minor Changes

- 0d9f083: Add filters to the API register overview, including live filter updates.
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

- 804dc03: Piwik Pro added.
  - Piwik (statistiek.rijksoverheid.nl) analytics tracking on the register sites.
  - Added configuration and components necessary for analytics.
  - Updated `ApiKeyForm` component to report submissions to analytics.
  - Bumped three packages by a minor version to accommodate the new feature.
  - Removed unused Matomo code from the layouts package.

### Patch Changes

- 4447980: Updated dependencies

  Removed standalone postcss.config.cjs files from apps (integrated into astro.config.mjs)

- 216e52a: 196 publiccodeyml pill badges toevoegen

  Small fixes: removed some old keys used in earlier responses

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
