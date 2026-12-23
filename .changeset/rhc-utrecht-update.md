---
"@developer-overheid-nl/don-register-components": major
"@developer-overheid-nl/don-register-layouts": major
"@developer-overheid-nl/api-register": patch
"@developer-overheid-nl/oss-register": patch
"@developer-overheid-nl/schema-register": patch
"@developer-overheid-nl/skills-register": patch
---

Rijkshuisstijl Community en Utrecht bijgewerkt (`components-react` 18, `components-css` 19, `button-react` 2, `navigation-bar-react` 2, `design-tokens` 18.1.1, `@utrecht/component-library-*` 9.0.17 / 15.0.4).

- `Button` gebruikt nu `nl-button` met `--nl-button-*` tokens. `disabled` zet `aria-disabled` en blokkeert klikken niet meer; gebruik `htmlDisabled` voor het echte `disabled`-attribuut. De verzendknoppen van de filters en het sleutelformulier gebruiken `htmlDisabled` tijdens het verzenden.
- `TopNavigation` is opnieuw opgebouwd op de nieuwe, samenstelbare `NavBar` met een menuknop op smalle schermen. `processNavBarItems` geeft nu `ProcessedNavBarItem[]` terug (met `current` in plaats van `bold`); dit type is ook geëxporteerd. De huidige pagina krijgt een dikke streep onder het item. De balk houdt de tekstkleur, de hoogte (3,625rem) en de dunne lijn eronder van de vorige versie.
- De tokens `--rhc-nav-bar-*` heten nu `--rhc-navigation-bar-*` (`-link-padding-*` is `-item-padding-*`). `Container`, `Footer` en `override.css` gebruiken de nieuwe namen; eigen CSS die de oude namen overschrijft moet worden hernoemd. `override.css` zet ook `--basis-text-font-family-default` (het lettertype van de site) en de regelhoogte van de Utrecht-knoppen terug.
- Iconen in knoppen uitgelijnd: de filterknoppen gebruiken `iconEnd` in plaats van een `slot="icon"`-kind, de sorteerknop in tabelkoppen (RHC `TableHeaderCell`) is een flex-rij en de Utrecht-knoppen (`ButtonAction`) houden hun regelhoogte van 1,875rem.
- De voettekst houdt de dunne bovenrand (1px) van de vorige versie.
- De directe dependency op `@rijkshuisstijl-community/design-tokens` is uit `components` en `layouts` gehaald; de tokens komen nu via `@developer-overheid-nl/proprietary/theme`.
