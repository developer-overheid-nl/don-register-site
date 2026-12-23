# @developer-overheid-nl/don-register-components

## 2.0.0

### Major Changes

- b69356b: De peer dependencies zijn bijgewerkt naar React 19.3: `react` en `react-dom` 19.3.1, `@types/react` en `@types/react-dom` `>=19.3 <19.4`. Projecten die deze packages gebruiken moeten ook naar React 19.3 (voorheen 19.2.3).

### Patch Changes

- eff8df6: Biome 2.6.11 opmaak toegepast op `DataBadge`, `SelectedValue` en enkele CSS-modules. Geen functionele wijziging.
- 6f98dc0: De `SortForm`-story accepteert `flow-end` naast `flex-end` voor `justify-content`, omdat nieuwere Chromium-versies de berekende waarde zo weergeven. Geen functionele wijziging.

## 1.9.0

### Minor Changes

- fe88df9: Een filteroptie of geselecteerd filter zonder resultaten wordt doorgestreept: het label van `AmountLabel` (filteropties en switches, het aantal "(0)" blijft zichtbaar) en de badge in `FilterBadges`. De `ToggleFilter` geeft een onbekend aantal niet meer door als 0. Een badge heeft voor schermlezers de tekst "(geen resultaten)". `getSelectedFiltersMap` geeft met labels het aantal (`count`) van de geselecteerde waarde mee als derde element van `[waarde, label, count]` (type `SelectedValue`).
- e6443ae: Het filterformulier, het sorteerformulier en de zoekbare filters zijn bruikbaar zonder JavaScript. De filterknop van `FacetFiltersForm` is zonder JavaScript (en zonder `onApply`) altijd zichtbaar. `SortForm` heeft een verzendknop, die alleen zonder JavaScript zichtbaar is, en stuurt de keuze als `sort=veld:volgorde` mee. In een zoekbaar filter (`SearchSelectFilter`) staan zonder JavaScript alle opties in de lijst. De stijlen herkennen JavaScript aan de klasse `js` op `<html>`; zonder die klasse blijft de terugvaloptie zichtbaar.
- c2a7bf3: Nieuwe componenten voor het overzicht, zonder afhankelijkheid van een store of Astro: `FacetFiltersForm` (filterformulier dat met `onApply` de filters na een korte pauze toepast zonder het formulier te versturen, en met `getFilters` de facetten ververst; zonder die props blijft het een gewoon GET-formulier), `ResultsHeading` en `FilterBadges` (kop met huidige filters, zoekterm en aantal resultaten), `ItemsList` (kaartenlijst met laad-, fout- en lege toestand) en de hook `useItemsAction` om de items te verversen bij een andere query.
- 8a89411: SortForm heeft een nieuwe prop `onSortChange`. Als deze is opgegeven, wordt het formulier niet meer verstuurd bij een andere keuze, maar wordt de gekozen `SortOption` doorgegeven aan de aanroeper (bijvoorbeeld om een store bij te werken). Zonder `onSortChange` blijft het gedrag gelijk. De keuze in de lijst volgt daarnaast wijzigingen van `sortBy` en `sortOrder` na de eerste render.

### Patch Changes

- 8a89411: CardAsLink accepteert nu HTML-attributen van het root-element (zoals `suppressHydrationWarning`) in het props-type.
- fe88df9: Een lege zoekterm (`q=`) telt als geen zoekterm: `FilterBadges` toont geen lege badge meer en `getFilterQuery` neemt geen lege `q` over.
- 8a89411: `options` is nu optioneel in de types van de multi-, single- en search-select filters (`MultiSelectFilterData`, `SingleSelectFilterData`, `SearchSelectFilterData`), omdat de API deze weglaat als een facet geen waarden heeft. SearchSelectFilter crasht daardoor niet meer bij een zoekopdracht zonder resultaten.
- 0a1f426: De `Table`-story types de `subcomponents` expliciet, zodat `tsc` geen TS4023 meer geeft op het niet-geëxporteerde `TableCaptionProps` van RHC. Geen functionele wijziging.
- Updated dependencies [fe88df9]
- Updated dependencies [e6443ae]
  - @developer-overheid-nl/don-register-locales@1.4.1

## 1.8.1

### Patch Changes

- de35450: Biome bijgewerkt naar 2.6.9. De CSS-eigenschappen van de tooltip zijn opnieuw gesorteerd en `getPagination` gebruikt `Math.min`. Het gedrag blijft gelijk.

## 1.8.0

### Minor Changes

- 1a2903f: `AccordionProvider` toegevoegd, gebaseerd op
  `@rijkshuisstijl-community/accordion-react`. `label` van een sectie accepteert
  een `ReactNode` in plaats van alleen een `string`.
- 1a2903f: `ButtonAction` ondersteunt nu ook `appearance="inline-button"`: een call-to-action die inline in lopende tekst staat, zonder knopachtergrond en -rand (eigen stijl in `button/styles.module.css`).
- 1a2903f: `DataBadge` toegevoegd: een niet-interactieve badge op basis van `@utrecht/data-badge-react`, met dezelfde `appearance`-varianten en styling als `DataBadgeLink` (de stijlen staan nu in `dataBadge/styles.module.css`). Beide componenten hebben daarnaast de nieuwe `appearance`-varianten `error`, `warning` en `hint`.
- 1a2903f: `DataList`, `DataListItem`, `DataListKey`, `DataListValue` en `DataListActions` toegevoegd als re-export van `@utrecht/component-library-react`, om uit te proberen voor sleutel-waardelijsten.
- b2156ed: `FacetFilters` heeft een nieuw filtertype `search-multi-select`: een lange lijst met zoekveld en "Toon meer", waarin meerdere opties gekozen kunnen worden (checkboxes).
  
  - `search-select` is hernoemd naar `search-single-select`. Het oude type is verouderd, maar blijft werken.
  - `getSelectedFilters` en `getSelectedFiltersMap` geven nu ook de gekozen opties van de zoek-filters terug.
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
- 1a2903f: `Table`, `TableBody`, `TableCaption`, `TableCell`, `TableFooter`, `TableHeader`, `TableHeaderCell` en `TableRow` toegevoegd als re-export van `@rijkshuisstijl-community/components-react`.

### Patch Changes

- b2156ed: `FacetFilters`: `onFilterChange` geeft nu alle wijzigingen sinds de laatste filterdata door. Eerder werd elke wijziging berekend vanaf de `filters`-prop, waardoor bij twee snelle wijzigingen alleen de laatste in de payload stond.
- b2156ed: `FacetFilters` opgesplitst in een component per filtertype (toggle, multi-select, single-select, search-select). Het gedrag en de exports blijven gelijk.
  
  - Het id van de hulptekst bij het zoekveld is nu uniek per filter (`<key>-search-help`).
  - "Toon meer" / "Toon minder" komen nu uit de vertalingen (`components.show-more`, `components.show-less`).
- f298d5c: Fix TypeScript errors: CSS-module class helpers in AlignBox, Grid and DataSummary accept `string | undefined`, `ReadOnlyTextInputProps` is exported, and the layouts package declares `astro/client` and `*.astro` types so plain `tsc` can check it.
- b5568ca: Storybook: toolbar-keuze "Iconenset" om te wisselen tussen de DON- en Tabler-iconen. De icon-galerij toont nu ook `mirror-fork-inline`. Geen wijziging in de componenten zelf.
- Updated dependencies [b2156ed]
- Updated dependencies [f298d5c]
- Updated dependencies [387c4d9]
- Updated dependencies [1a2903f]
- Updated dependencies [b5568ca]
  - @developer-overheid-nl/don-register-locales@1.4.0

## 1.7.0

### Minor Changes

- fbc3ac4: Add `ButtonLink`: a re-export of the RHC `ButtonLink`, a link styled as a button for navigation that should stand
  out as an action.
- fbc3ac4: FacetFilters: add a `search-select` filter type for choosing one option from a long list. It shows the first
  `showTop` options with a "Toon meer"/"Toon minder" toggle, has a search field that filters the options client-side,
  keeps the chosen option visible while searching, and shows "Geen opties gevonden" when nothing matches. Alert spacing
  changed.
- fbc3ac4: Add `LinkButton`: the RHC `LinkButton` (a button styled as a link, for actions on the current page) with an extra
  `appearance="small"` variant that removes the block padding and uses a smaller font size.

### Patch Changes

- fbc3ac4: FacetFilters: `onFilterChange` now reports only the chosen option for `single-select` and `search-select` filters
  (and an empty list for "Alle"), instead of appending it to the previous selection.
- 1605813: Switch: fix screen reader names. In `explicit` mode the "on" radio is now named "Aan" and the "off" radio "Uit"
  (they were swapped). The default switch now has `role="switch"` and no longer puts a static "Aan"/"Uit" text in its
  name, which went stale after toggling. The `checked` prop is now passed to the default switch input. In `explicit`
  mode with neither option selected, the switch now shows an indeterminate state (thumb in the middle) and the first
  click selects "on"; before, it looked "off" and the first click selected "off", so nothing seemed to change.
  
  FormFieldSwitch: the switch (or, in `explicit` mode, the radio group) is now named by the description plus the amount,
  e.g. "… publiccode.yml bestand. (9)". Before, the group name ended with the first radio's name and the amount only
  belonged to the "on" radio. `AmountLabel` accepts an optional `id` for this.
- Updated dependencies [fbc3ac4]
  - @developer-overheid-nl/don-register-locales@1.3.0

## 1.6.2

### Patch Changes

- 476c880: Replace `parse-link-header` with a TypeScript port (`parseLinkHeader`) that does not need Node's `url.parse`, and remove the `PARSE_LINK_HEADER_*` env workaround from the apps. Query parameters that appear more than once in a link URL are returned as an array; `parseHeaders` uses the first value when `page` or `perPage` is repeated.

## 1.6.1

### Patch Changes

- 54d183b: Updated Readme files to point to the correct CHANGELOG links in the GitHub repository instead of local paths.
- Updated dependencies [54d183b]
  - @developer-overheid-nl/don-register-locales@1.2.3

## 1.6.0

### Minor Changes

- 812b070: `ButtonAction` toegevoegd: een link in de vorm van een knop, voor calls to action zoals "API toevoegen".

## 1.5.1

### Patch Changes

- Updated dependencies [fe3b5a0]
  - @developer-overheid-nl/don-register-locales@1.2.2

## 1.5.0

### Minor Changes

- 2eb8237: Add a generic sorting form and enable sorting by the supported fields in the API Register and Open Source Register.

## 1.4.0

### Minor Changes

- ffd6c71: Add Storybook stories and documentation for every component, add a new `Grid` layout component,
  and fix a `ScoreBadge` deprecation message.

## 1.3.2

### Patch Changes

- 9d30474: Voeg Storybook toe met basisstories voor gedeelde componenten en Chromatic-ondersteuning voor visuele review.

## 1.3.1

### Patch Changes

- d8a39db: Bugfixes pagination parsers en facetfilters, description toegevoegd aan single-select.
- e5f0a52: Keep the publiccode filter state explicit in the OSS register.
  Toggle filters now preserve both `true` and `false` values in the query string, and selected filter badges correctly toggle the publiccode filter instead of removing it.
- 0f983ad: Upgraded Astro to 6.4.2
- Updated dependencies [de238a8]
- Updated dependencies [0f983ad]
  - @developer-overheid-nl/don-register-locales@1.2.1

## 1.3.0

### Minor Changes

- 4d320fc: Pagination component update:
  - Eerste- en laatste-pagina knoppen toegevoegd.
  - Mogelijkheid toegevoegd voor paginaknoppen voor en na huidige pagina.
  - Ellips toegevoegd voor pagina's buiten bereik.
  - Verbeterde toegankelijkheid met ARIA-labels en title-tags.
  - Helper-functions uitgebreidt voor paginering logica.
  - translation.json bijgewerkt voor nieuwe paginering labels.
  - Tests toegevoegd.
- 4521021: Hidden fields toegevoegd om bijv search- en filters in url te behouden. In:
  - Search component
  - Facet Filters component
- 817ee0f: Nieuwe features voor BadgeList, DataBadgeLink en FacetFilters componenten
  - `table` layout style toegevoegd aan BadgeList, element met class `.label` krijgt table-caption styling.
  - `link` layout style toegevoegd aan DataBadgeLink toegevoegd.
  - getSelectedFiltersMap function toegevoegd, zodat labels van de categorieen ook getoond kunnen worden.
  - Deprecations:
    - getSelectedFilters function deprecated.
    - Filters component.
  - Fixes:
    - Tooltip triangle fix.
  - Localisation:
    - Filter-gerelateerde termen geupdated en toegevoegd.

### Patch Changes

- Updated dependencies [4d320fc]
- Updated dependencies [817ee0f]
  - @developer-overheid-nl/don-register-locales@1.2.0

## 1.2.0

### Minor Changes

- b404400: Nieuwe components:

  - FacetFilters, met de types:
    - toggle: boolean filter (switch)
    - multi-select: multiple options, multiple selectable (checkboxes)
    - single-select: multiple options, single selectable (radiobuttons)
  - AmountLabel: label with amount, used in FacetFilters
  - FormFieldCheckboxGroup
  - FormFieldCheckboxOption, with amount label
  - FormFieldRadioGroup
  - FormFieldRadioOption, with amount label
  - Switch: toggle (checkbox)
  - FormFieldSwitch, with amount label
  - InfoButton
  - Tooltip: html popover tooltip; default met InfoButton
  - Overlay: overlay component, blurs the background
  - BadgeList, list for Badge components

  - Changed components:

    - AlignBox: wrap toegevoegd
    - DataBadgeLink: tabIndex toegevoegd met default `undefined`, omdat RHC tabindex=0 op `span` had gezet, fixed Focus styling.
    - Heading: HeadingProps, clampHeadingLevel exported
    - Paragraph: `short` property en styling toegevoegd
    - PillBadge: focus and hover styling toegevoegd

  - Nieuwe translation keys toegevoegd

- 4bc38b3: Refactor PiwikPro component to deprecate pageTitle prop and introduce customEvent for event tracking

### Patch Changes

- a7a1405: Small bugfixes, server error details in action, future test file setup
- Updated dependencies [b404400]
- Updated dependencies [b404400]
- Updated dependencies [a7a1405]
  - @developer-overheid-nl/don-register-locales@1.1.0

## 1.1.0

### Minor Changes

- 804dc03: Added Analytics component.
  - Added `PiwikPro` component to encapsulate Piwik analytics tracking.
  - Added restProps to `AlignBox` component and `CopyButton` component.

### Patch Changes

- 4447980: Updated dependencies

  Removed standalone postcss.config.cjs files from apps (integrated into astro.config.mjs)

- f7034b9: Updated dependencies:
  - @rijkshuisstijl-community/components-css
  - @rijkshuisstijl-community/components-react
- ded15aa: fix: exclude 'current' property when mapping NavBar items

## 1.0.0

### Major Changes

- d8d2e78: Version 1.0!
- 8dde9ed: Nieuwe componenten

  - Button
  - Fieldset
  - FormFieldLabel
  - FormFieldTextInput

  Wijzigingen

  - ReadOnlyTextInput: fontVariant toegevoegd.

### Patch Changes

- 3b4f506: Change value to defaultValue in search form.
- Updated dependencies [8dde9ed]
- Updated dependencies [d8d2e78]
  - @developer-overheid-nl/don-register-locales@1.0.0
