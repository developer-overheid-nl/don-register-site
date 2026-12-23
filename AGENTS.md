# AGENTS.md

This file provides guidance to Claude Code (claude.ai/code) and others when working with code in this repository.

Read [MAINTENANCE.md](MAINTENANCE.md) before adding files, updating dependencies, releasing, or deploying. It covers where things go, where the docs are, and how to update, release, and deploy.

## What this is

A pnpm-workspace monorepo hosting four Astro sites for developer.overheid.nl:

- `apps/api-register` — API-register (apis.developer.overheid.nl)
- `apps/oss-register` — Open Source Register (oss.developer.overheid.nl)
- `apps/schema-register` — Schema-register (schemas.developer.overheid.nl)
- `apps/skills-register` — Skills-register (skills.developer.overheid.nl)

They share three publishable packages:

- `packages/components` — generic React components (`@developer-overheid-nl/don-register-components`), built on [Rijkshuisstijl Community Componenten](https://github.com/nl-design-system/rijkshuisstijl-community)
- `packages/layouts` — Astro layouts and SSR helper functions (`@developer-overheid-nl/don-register-layouts`), under `src/don/` (room for other orgs' layouts later)
- `packages/locales` — i18next translation strings, currently only `nl/translation.json`

`proprietary-don` / `proprietary-example` hold copyrighted/example assets (logos, fonts, icons). Apps depend on the generic `@developer-overheid-nl/proprietary` name, which is aliased in each app's `package.json` to one of these two workspace packages — the codebase always imports `@developer-overheid-nl/proprietary`, never the concrete package directly. All apps + packages also get consumed as a starting point by the external [register-site-template](https://github.com/developer-overheid-nl/register-site-template) repo, so avoid baking app-specific assumptions into `packages/*`.

## Commands

Run from the repo root.

```
pnpm install                # install deps
pnpm start                  # interactive, searchable menu to pick and run any root script
pnpm dev                    # run all app dev servers in parallel (4321, then 4322/4323/4324 as ports are taken)
pnpm dev:api / :oss / :schema / :skills   # run a single app's dev server (localhost:4321)
pnpm dev:api:prod / :oss:prod   # dev server in production mode (.env.production)
pnpm build                  # build all apps to ./dist
pnpm build:api / :oss / :schema / :skills
pnpm preview:api / :oss / :schema / :skills  # preview a production build locally
pnpm start:api / :oss / :schema / :skills    # run a built app's server (node entry.mjs, port 4321)

pnpm test                   # vitest (unit tests, workspace-wide via projects: packages/*, apps/*)
pnpm test -- run <file>     # run a single vitest file/pattern, non-watch
pnpm test:storybook         # vitest project that runs Storybook interaction/play-function tests (browser mode via Playwright)
pnpm test:e2e               # cypress e2e for both api and oss (needs the apps already running/built)
pnpm test:e2e:api / :oss    # cypress against one app only (baseUrl 4321 / 4322)
pnpm test:e2e:open          # cypress interactive runner

pnpm test:ts                 # tsc --noEmit: root files, then each app/package with its own tsconfig
pnpm biome:check              # biome check --write (format + lint + import sort)
pnpm biome:migrate            # migrate biome.json after a Biome upgrade
pnpm storybook:dev            # storybook dev server on :6006
pnpm storybook:build          # build Storybook to ./storybook-static
pnpm chromatic                # visual tests of Storybook (needs CHROMATIC_PROJECT_TOKEN)

pnpm generate:oas:types      # regenerate OpenAPI-derived TS types from the OAS URLs in scripts/generate-oas-types.mjs (Hey API); optional app names as arguments

pnpm changeset               # add a changeset (see MAINTENANCE.md §5)
pnpm changesets:status       # show pending changesets
pnpm astro ...               # run Astro CLI commands, e.g. `pnpm astro -- --help`
```

A pre-commit hook (lefthook) runs `biome check` on staged files automatically.

## Architecture

### Data flow: Astro SSR + generated OpenAPI types

Each app is `output: "server"` (Node adapter, standalone). Pages fetch data server-side in the Astro frontmatter using a small typed fetch client (`createClient` from `@developer-overheid-nl/don-register-layouts/client`, same call shape as the former `openapi-fetch`), typed against generated schemas:

- `scripts/generate-oas-types.mjs` lists every backend API (prod + test URL). `pnpm generate:oas:types` runs [Hey API](https://heyapi.dev/openapi/typescript/get-started) (`@hey-api/openapi-ts`, needs TypeScript <= 6) and writes `src/types/generated/<api|tools>/<prod|test>/` per app: Hey API's `types.gen.ts` plus `paths.gen.ts` (`paths`, `operations`, `components`, `ApiPaths`).
- Each app's `src/types/api-schema.ts` is a thin switcher: it re-exports either `./generated/api/prod/paths.gen` (default, must be what's committed) or `./generated/api/test/paths.gen`. See "Hard rules" below and MAINTENANCE.md §3.
- `createClient<paths>({ baseUrl })` gives fully-typed `GET`/`POST` calls; route paths are referenced via generated `*Paths` enums (e.g. `ApiPaths.listApis`) rather than string literals.
- Server-only secrets/config (API URLs, keys, Piwik Pro IDs, Altcha HMAC key) are declared in each app's `astro.config.mjs` under `env.schema` (Astro's typed env) and consumed via `astro:env/server`.
- Mutations / form submissions go through Astro Actions (`astro:actions`, `defineAction`) in `src/actions/index.ts`, not API routes.

### Page structure per app

Each register app follows the same routing pattern (illustrated by api-register, mirrored in oss-register/schema-register with `apis`→`repositories`/`schemas`):

- `/apis` (bare) redirects/rewrites to `/apis/pagina/1` — pagination always lives under `pagina/[...page]`.
- `/apis/pagina/[...page].astro` — the overview/listing page: builds routing/query info via `getRouting`/`getSearchParams` (from `@developer-overheid-nl/don-register-layouts`), fetches the paginated list + facet filters from the API, and renders it through the `DonOverview` layout plus the app's islands (`FacetFiltersForm`, `Search`, `SortForm`, `ResultsHeading`, `ItemsList`, `Pagination`).
- The overview updates without a page reload: the page puts the server data in nanostores (`src/store/*.ts`, created with `shared` from `@inox-tools/request-nanostores`, so the `inoxToolsRequestNanostores()` integration is required in `astro.config.mjs`), and thin app wrappers in `src/components/` connect the store to a generic, props-driven component from `packages/components` (`FacetFiltersForm` with `getFilters`/`onApply`, `ResultsHeading`, `ItemsList` + `useItemsAction`) or to `Search`/`SortForm`/`Pagination`. Stores, `astro:actions` and the cards (`renderItem`) stay in the app; `packages/*` never import them. Without JavaScript the same pages work as plain GET forms and links.
- No-JS contract: the Base layout loads `scripts/js-flag.js` (an external file, so a strict CSP allows it), which adds `html.js` before first paint. The no-JS fallbacks are the default look and are hidden only under a `.js` ancestor (`html.js` in the apps): the filter button (always visible without JS), the sort submit button, and all options of search-select filters. The sort form sends `sort=field:order`; the bare overview route (`/apis`, `/repositories`) redirects it to `sortBy`/`sortOrder` with `normalizeSortParam`. In Storybook each story gets its own `.js` wrapper (the `html` element is shared on a docs page), and `parameters: { noJs: true }` removes it to show the fallbacks.
- `/apis/[id].astro` — detail page for a single item, using the `Detail`-style layout.
- `/apis/zoeken`, `/apis/toevoegen.md`, `/apis/download` — search, static "how to add" content (Markdown via a local `Markdown.astro` layout + `layouts.Markdown`), and data download endpoints.
- `app.config.ts` at the app root centralizes per-site config: title, meta description, top navigation items, i18n overrides layered on top of `packages/locales`, and item-type labels — read this first when a page's copy/labels/nav seem app-specific.

### Shared layout/component boundary

- `packages/layouts` provides Astro-level page shells (`Base`, `Basic`, `BasicWithAside`, `Detail`, `Overview` under `src/don/`) and pure helper functions (`getPagination`, `getRouting`, `getSearchParams`, `parseLinkHeader`, `pushLocation`/`pushFilters`, `getFilterQuery`, `getErrorMessage`, ...), exported client-safe through the `/helpers` subpath — these have unit tests colocated as `*.test.ts`.
- `packages/components` provides the React component library, each component in its own folder (e.g. `src/button/Button.tsx` + `Button.stories.tsx`). Components are consumed by apps via the package's subpath exports (`@developer-overheid-nl/don-register-components`, `.../i18n`, `.../analytics`, `.../client`).
- CSS: global breakpoints/reset/helpers live in `packages/layouts/src/styles`; apps wire them in via PostCSS (`postcssGlobalData`, `postcssCustomMedia`) in `astro.config.mjs`; app-local component styles use CSS Modules (`*.module.css`).

### Storybook conventions (packages/components)

- Story `tags` render as sidebar badges (configured in `.storybook/manager.ts`): `re-export` (thin pass-through of an RHC component), `remixed`/`mixed` (RHC component with local additions), `custom` (fully local), `deprecated` (pair with an `@deprecated` JSDoc comment, surfaced by autodocs), `code-only` (layout/helper building block, not a standalone design element).
- Language convention: JSDoc comments on component source (`.tsx` props/interfaces, component descriptions) are written in **English**; the descriptive comment above a story's `meta` object is written in **Dutch**, matching the Dutch labels/example data used throughout stories.
- A component's `Props` interface must be `export`ed or `satisfies Meta<typeof Component>` fails with TS4023.
- Prefer realistic example data pulled from actual app usage (e.g. `app.config.ts` footer columns, real org names like Kadaster/Geonovum/Logius) over generic placeholders.
- After adding/editing a story, verify with `tsc --noEmit -p packages/components/tsconfig.json`, `biome check --write`, and `npx vitest run --project=storybook` (must be run from the repo root — it doesn't resolve from inside `packages/components`).

## Formatting and linting

Biome handles formatting, linting, and import sorting (`biome.json`). `.astro` files have some rules relaxed (const, import-type and unused checks are off) because Biome's Astro support is partial. CI runs `biome ci` and fails pull requests on warnings.

## Visual Regression

Chromatic runs visual regression tests on Storybook. If their MCP-server is active, use it toegether with their skills. If it is not installed or down inform the user.

After you push, check the latest Chromatic build for this branch.

- Fix broken stories and new accessibility violations, push, and check the next build.
- Repeat until the build has no broken stories or new violations.
- List the remaining visual changes in the pull request for a person to review. Don't accept them.
- Mark the pull request ready only once the Chromatic build has finished. A passing CI job doesn't mean the UI passed.
- To test a UI change, add or update a story. Don't write a separate page-level test for the same thing.

## Hard rules

Details for each rule are in [MAINTENANCE.md](MAINTENANCE.md).

1. On `main`, every schema switcher (`api-schema.ts`, `tools-schema.ts`) exports from `generated/*/prod`. Point it at `generated/*/test` only on a branch while developing or deploying to test (§3, §6).
2. Add a changeset (`pnpm changeset`) for every change in `packages/*` or `proprietary-*` (§5). Exception: updating a devDependency that is only used in `package.json` scripts (for example `rimraf`).
3. Never hand-edit generated files: `apps/*/src/types/generated/`, `*/CHANGELOG.md` (§3).
4. Keep `packages/*` free of app-specific assumptions; the external register-site-template consumes them (§2).
5. When a change makes a doc wrong, fix the owning doc in the same change (§7).
