---
"@developer-overheid-nl/don-register-layouts": minor
---

Add a `@developer-overheid-nl/don-register-layouts/client` subpath export with `createClient`, a small typed fetch client with the same call shape as `openapi-fetch` (`client.GET(path, { params: { query, path }, headers, body })` resolving to `{ data, error, response }`). It replaces `openapi-fetch`, which is no longer maintained. The generated `paths` types come from `@hey-api/openapi-ts` via `pnpm generate:oas:types`.
