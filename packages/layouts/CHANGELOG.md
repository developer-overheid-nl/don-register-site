# @developer-overheid-nl/don-register-layouts

## 3.0.0

### Major Changes

- b69356b: De peer dependencies zijn bijgewerkt naar React 19.3: `react` en `react-dom` 19.3.1, `@types/react` en `@types/react-dom` `>=19.3 <19.4`. Projecten die deze packages gebruiken moeten ook naar React 19.3 (voorheen 19.2.3).

### Patch Changes

- Updated dependencies [eff8df6]
- Updated dependencies [b69356b]
- Updated dependencies [6f98dc0]
  - @developer-overheid-nl/don-register-components@2.0.0

## 2.4.0

### Minor Changes

- 8a89411: Add a `@developer-overheid-nl/don-register-layouts/helpers` subpath export with the pure TypeScript helpers (`getPagination`, `parseHeaders`, `getRouting`, `getSearchParams`, `parseLinkHeader`). Unlike the package root, it doesn't import Astro components, so it can be used in client-side React islands.
- e6443ae: De `Base` layout laadt een klein extern script (geen inline script, dus bruikbaar met een strikte Content-Security-Policy) dat de klasse `js` aan `<html>` toevoegt. Nieuwe helper `normalizeSortParam` in de `helpers` subpath export zet `sort=veld:volgorde` van een sorteerformulier zonder JavaScript om naar `sortBy` en `sortOrder`.
- c2a7bf3: De `helpers` subpath export heeft nieuwe, client-veilige helpers voor het overzicht: `pushLocation`, `pushFilters` en `getLocationUrl` (query-parameters van de browserlocatie wijzigen zonder paginaverversing), `getFilterQuery`, `selectedFiltersToEntries`, `applyExplicitFalseFilters`, `withSortFields` en `getErrorMessage`.

### Patch Changes

- fe88df9: Een lege zoekterm (`q=`) telt als geen zoekterm: `FilterBadges` toont geen lege badge meer en `getFilterQuery` neemt geen lege `q` over.
- fe88df9: Een filteroptie of geselecteerd filter zonder resultaten wordt doorgestreept: het label van `AmountLabel` (filteropties en switches, het aantal "(0)" blijft zichtbaar) en de badge in `FilterBadges`. De `ToggleFilter` geeft een onbekend aantal niet meer door als 0. Een badge heeft voor schermlezers de tekst "(geen resultaten)". `getSelectedFiltersMap` geeft met labels het aantal (`count`) van de geselecteerde waarde mee als derde element van `[waarde, label, count]` (type `SelectedValue`).
- 582195a: De terugknop (en vooruitknop) laadt de pagina opnieuw voor de locatie waar je terugkeert. Voorheen veranderde alleen de URL en bleven de filters, facetten en resultaten staan op de laatste keuze, omdat `pushLocation` de locatie zonder paginaverversing aanpast. De luisteraar wordt bij het laden van de pagina geregistreerd, zodat ook twee keer terug goed gaat: na de eerste verversing beschouwt de browser de eerder toegevoegde geschiedenisitems nog als dezelfde pagina.
- Updated dependencies [8a89411]
- Updated dependencies [fe88df9]
- Updated dependencies [fe88df9]
- Updated dependencies [e6443ae]
- Updated dependencies [e6443ae]
- Updated dependencies [c2a7bf3]
- Updated dependencies [8a89411]
- Updated dependencies [8a89411]
- Updated dependencies [0a1f426]
  - @developer-overheid-nl/don-register-components@1.9.0
  - @developer-overheid-nl/don-register-locales@1.4.1

## 2.3.1

### Patch Changes

- de35450: Biome bijgewerkt naar 2.6.9. De CSS-eigenschappen van de tooltip zijn opnieuw gesorteerd en `getPagination` gebruikt `Math.min`. Het gedrag blijft gelijk.
- Updated dependencies [de35450]
  - @developer-overheid-nl/don-register-components@1.8.1

## 2.3.0

### Minor Changes

- 252b932: Rijkshuisstijl Community (RHC) bijgewerkt: design-tokens 11 → 18, components-css 12 → 18, components-react 11 → 17.
  
  - Componenten komen nu uit de losse RHC-packages
    (bijv. `@rijkshuisstijl-community/button-react/no-side-effects`).
    `components-react` blijft alleen nodig voor `FormField*` en `Table*`.
  - Het thema heet nu `groen`: `design-tokens/dist/groen/root.css` in plaats van `dist/uitvoerend-groen/root.css`.
  - De footer houdt het oude ontwerp: `footer-react` en `footer-css` staan vast op 1.x.
  - `--rhc-space-200` is hernoemd naar `--rhc-space-xl`.
  - `Paragraph` met `purpose="short"` geeft de prop niet meer door aan RHC.
  - Het uiterlijk blijft gelijk aan RHC 11: `override.css` zet de gewijzigde tokens terug
    (blauwe koppen, groene kaarten/badges, 24px iconen, footer-tokens, max-breedte 1280px).
    Alert, Header, Footer en FormFieldCheckboxOption krijgen kleine CSS-correcties.

### Patch Changes

- 1a2903f: `--utrecht-data-list-*` variabelen toegevoegd aan `override.css`, zodat `DataList` in het thema een eigen stijl krijgt.
- f298d5c: Fix TypeScript errors: CSS-module class helpers in AlignBox, Grid and DataSummary accept `string | undefined`, `ReadOnlyTextInputProps` is exported, and the layouts package declares `astro/client` and `*.astro` types so plain `tsc` can check it.
- 9da217c: Override voor `--nl-link-hover-text-decoration-thickness` (1px) toegevoegd, zodat links bij hover weer de dunne onderstreping krijgen na de RHC design-tokens 18-update.
- Updated dependencies [1a2903f]
- Updated dependencies [1a2903f]
- Updated dependencies [1a2903f]
- Updated dependencies [1a2903f]
- Updated dependencies [b2156ed]
- Updated dependencies [b2156ed]
- Updated dependencies [b2156ed]
- Updated dependencies [f298d5c]
- Updated dependencies [f298d5c]
- Updated dependencies [387c4d9]
- Updated dependencies [1a2903f]
- Updated dependencies [b5568ca]
- Updated dependencies [252b932]
- Updated dependencies [b5568ca]
- Updated dependencies [1a2903f]
  - @developer-overheid-nl/don-register-components@1.8.0
  - @developer-overheid-nl/don-register-locales@1.4.0

## 2.2.0

### Minor Changes

- afbcd81: Een site-brede melding onder het hoofdmenu, en het Schema-register gebruikt hem voor zijn beta-status.
  
  De `Base`-layout rendert `appConfig.notice` als die er is: een `Alert` met markdown-inhoud, in een eigen rij tussen de navigatie en de pagina-inhoud. Registers zonder `notice` veranderen niet.
  
  Het Schema-register meldt daarmee op elke pagina dat verwijzen met `$ref` kan tijdens het ontwerpen, maar dat een schema voor productiegebruik eerst gekopieerd moet worden, omdat er nog geen Schema Design Rules zijn en URL's, versionering en bestandsnamen dus nog kunnen wijzigen. De melding verwijst naar de werkgroep bij het Kennisplatform API's en naar don-static voor het toevoegen van een schema.
  
  De pagina "Schema's toevoegen" is vervallen, met de link ernaartoe in de footer. Die pagina beschreef toevoegen via de API of per mail, en dat kan voor dit register niet; toevoegen gaat met een pull request op don-static, en de melding bovenaan verwijst daarheen.
  
  De introtekst op het schemaoverzicht is vervallen, inclusief de knop "Toevoegen aan het Schema-register". De bètamelding stond daar dubbel met de nieuwe melding bovenaan.

## 2.1.1

### Patch Changes

- Updated dependencies [fbc3ac4]
- Updated dependencies [fbc3ac4]
- Updated dependencies [fbc3ac4]
- Updated dependencies [fbc3ac4]
- Updated dependencies [fbc3ac4]
- Updated dependencies [1605813]
  - @developer-overheid-nl/don-register-components@1.7.0
  - @developer-overheid-nl/don-register-locales@1.3.0

## 2.1.0

### Minor Changes

- 476c880: Replace `parse-link-header` with a TypeScript port (`parseLinkHeader`) that does not need Node's `url.parse`, and remove the `PARSE_LINK_HEADER_*` env workaround from the apps. Query parameters that appear more than once in a link URL are returned as an array; `parseHeaders` uses the first value when `page` or `perPage` is repeated.

### Patch Changes

- Updated dependencies [476c880]
  - @developer-overheid-nl/don-register-components@1.6.2

## 2.0.2

### Patch Changes

- 54d183b: Updated Readme files to point to the correct CHANGELOG links in the GitHub repository instead of local paths.
- Updated dependencies [54d183b]
  - @developer-overheid-nl/don-register-components@1.6.1
  - @developer-overheid-nl/don-register-locales@1.2.3

## 2.0.1

### Patch Changes

- Updated dependencies [812b070]
  - @developer-overheid-nl/don-register-components@1.6.0

## 2.0.0

### Major Changes

- fe3b5a0: Meta tags added for descriptions and social images.
    - Main site name added to title.
    - Description is now per page changeable.
    - Added social images, these are per route pattern in app.config.ts (at least the "/"-key is needed).
  - Fix in "meta-description" locale, it was showning "items" instead the name of the item.

### Patch Changes

- Updated dependencies [fe3b5a0]
  - @developer-overheid-nl/don-register-locales@1.2.2
  - @developer-overheid-nl/don-register-components@1.5.1

## 1.2.4

### Patch Changes

- Updated dependencies [2eb8237]
  - @developer-overheid-nl/don-register-components@1.5.0

## 1.2.3

### Patch Changes

- Updated dependencies [ffd6c71]
  - @developer-overheid-nl/don-register-components@1.4.0

## 1.2.2

### Patch Changes

- Updated dependencies [9d30474]
  - @developer-overheid-nl/don-register-components@1.3.2

## 1.2.1

### Patch Changes

- d8a39db: Bugfixes pagination parsers en facetfilters, description toegevoegd aan single-select.
- 0f983ad: Upgraded Astro to 6.4.2
- Updated dependencies [d8a39db]
- Updated dependencies [e5f0a52]
- Updated dependencies [de238a8]
- Updated dependencies [0f983ad]
  - @developer-overheid-nl/don-register-components@1.3.1
  - @developer-overheid-nl/don-register-locales@1.2.1

## 1.2.0

### Minor Changes

- 4d320fc: Pagination component update:
  - Eerste- en laatste-pagina knoppen toegevoegd.
  - Mogelijkheid toegevoegd voor paginaknoppen voor en na huidige pagina.
  - Ellips toegevoegd voor pagina's buiten bereik.
  - Verbeterde toegankelijkheid met ARIA-labels en title-tags.
  - Helper-functions uitgebreidt voor paginering logica.
  - translation.json bijgewerkt voor nieuwe paginering labels.
  - Tests toegevoegd.

### Patch Changes

- Updated dependencies [4d320fc]
- Updated dependencies [4521021]
- Updated dependencies [817ee0f]
  - @developer-overheid-nl/don-register-components@1.3.0
  - @developer-overheid-nl/don-register-locales@1.2.0

## 1.1.0

### Minor Changes

- b404400: In `getRouting` return object `queryObject` toegevoegd en `query` deprecated.

### Patch Changes

- Updated dependencies [b404400]
- Updated dependencies [b404400]
- Updated dependencies [4bc38b3]
- Updated dependencies [a7a1405]
  - @developer-overheid-nl/don-register-locales@1.1.0
  - @developer-overheid-nl/don-register-components@1.2.0

## 1.0.2

### Patch Changes

- 4447980: Updated dependencies

  Removed standalone postcss.config.cjs files from apps (integrated into astro.config.mjs)

- 804dc03: Removed unused Matomo code
- f7034b9: Updated dependencies:
  - @rijkshuisstijl-community/components-css
  - @rijkshuisstijl-community/components-react
- Updated dependencies [4447980]
- Updated dependencies [804dc03]
- Updated dependencies [f7034b9]
- Updated dependencies [ded15aa]
  - @developer-overheid-nl/don-register-components@1.1.0

## 1.0.0

### Major Changes

- d8d2e78: Version 1.0!

### Minor Changes

- 8dde9ed: Nieuwe layouts
  - BasicWithAside
  - Wijzigingen
    - Base.astro: meta description gewijzigd, nu dynamisch vanuit app-config.ts

### Patch Changes

- Updated dependencies [8dde9ed]
- Updated dependencies [d8d2e78]
- Updated dependencies [3b4f506]
- Updated dependencies [8dde9ed]
  - @developer-overheid-nl/don-register-locales@1.0.0
  - @developer-overheid-nl/don-register-components@1.0.0
