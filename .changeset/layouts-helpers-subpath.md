---
"@developer-overheid-nl/don-register-layouts": minor
---

Add a `@developer-overheid-nl/don-register-layouts/helpers` subpath export with the pure TypeScript helpers (`getPagination`, `parseHeaders`, `getRouting`, `getSearchParams`, `parseLinkHeader`). Unlike the package root, it doesn't import Astro components, so it can be used in client-side React islands.
