# @developer-overheid-nl/don-register-locales

## 1.4.1

### Patch Changes

- fe88df9: Een filteroptie of geselecteerd filter zonder resultaten wordt doorgestreept: het label van `AmountLabel` (filteropties en switches, het aantal "(0)" blijft zichtbaar) en de badge in `FilterBadges`. De `ToggleFilter` geeft een onbekend aantal niet meer door als 0. Een badge heeft voor schermlezers de tekst "(geen resultaten)". `getSelectedFiltersMap` geeft met labels het aantal (`count`) van de geselecteerde waarde mee als derde element van `[waarde, label, count]` (type `SelectedValue`).
- e6443ae: Nieuwe vertaling `components.sort-apply` voor de verzendknop van het sorteerformulier.

## 1.4.0

### Minor Changes

- f298d5c: Add `components.lifecycle-status-active_future` ("Active, wordt Deprecated per {{date}}") for an active API with an upcoming deprecation date.
- 387c4d9: Add translation keys for the dependency table per package manager: `components.definition-file`, `package-manager`, `package-manager-table-caption`, `direct-dependencies` and `transitive-dependencies`.
- 1a2903f: Vertalingen toegevoegd voor scandata van repositories: scan, status (compleet, incompleet, gefaald), checks, score, packages, packagemanagers, manifests (met meervoudsvormen), uitleg en repository-scan.
- b5568ca: Repositories met forktype `MIRROR` krijgen in het overzicht een eigen icoon (`mirror-fork-inline`) en een eigen tooltip ("mirror (fork)").
  
  - Nieuw icoon `mirror-fork-inline` in de DON- en Tabler-sprites.
  - Nieuwe vertaling `components.fork_MIRROR`.

### Patch Changes

- b2156ed: `FacetFilters` opgesplitst in een component per filtertype (toggle, multi-select, single-select, search-select). Het gedrag en de exports blijven gelijk.
  
  - Het id van de hulptekst bij het zoekveld is nu uniek per filter (`<key>-search-help`).
  - "Toon meer" / "Toon minder" komen nu uit de vertalingen (`components.show-more`, `components.show-less`).

## 1.3.0

### Minor Changes

- fbc3ac4: Add `components.filter-search-select-help` and `components.no-options-found` for the FacetFilters `search-select`
  filter, and shorten `components.search-help` to "Zoek in titels. Druk op Enter om te zoeken."

## 1.2.3

### Patch Changes

- 54d183b: Updated Readme files to point to the correct CHANGELOG links in the GitHub repository instead of local paths.

## 1.2.2

### Patch Changes

- fe3b5a0: Meta tags added for descriptions and social images.
    - Main site name added to title.
    - Description is now per page changeable.
    - Added social images, these are per route pattern in app.config.ts (at least the "/"-key is needed).
  - Fix in "meta-description" locale, it was showning "items" instead the name of the item.

## 1.2.1

### Patch Changes

- de238a8: Show a warning banner on API detail pages when an API has the `retired` lifecycle status.
- 0f983ad: Upgraded Astro to 6.4.2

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

## 1.1.0

### Minor Changes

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

### Patch Changes

- a7a1405: Small bugfixes, server error details in action, future test file setup

## 1.0.0

### Major Changes

- d8d2e78: Version 1.0!

### Minor Changes

- 8dde9ed: nieuwe vertalingen toegevoegd voor foutmeldingen bij het aanvragen van een API-sleutel.
