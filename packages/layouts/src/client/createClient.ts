import type {
  Client,
  ClientOptions,
  HeadersInput,
  HttpMethod,
  MethodFn,
} from "./types";

type QueryValue = string | number | boolean | Date | null | undefined;

const encode = (value: string) => encodeURIComponent(value);

const serializeValue = (value: Exclude<QueryValue, null | undefined>) =>
  value instanceof Date ? value.toISOString() : String(value);

/**
 * Serializes query params as `form` + `explode`: arrays become repeated keys
 * (`a=1&a=2`) and nested objects are flattened (`{ a: { b: 1 } }` → `b=1`).
 * `undefined` and `null` values are skipped.
 */
export function serializeQuery(query: unknown): string {
  if (!query || typeof query !== "object") return "";
  const pairs: string[] = [];

  const add = (key: string, value: unknown) => {
    if (value === undefined || value === null) return;
    if (Array.isArray(value)) {
      for (const item of value) add(key, item);
    } else if (typeof value === "object" && !(value instanceof Date)) {
      for (const [k, v] of Object.entries(value)) add(k, v);
    } else {
      pairs.push(
        `${encode(key)}=${encode(serializeValue(value as Exclude<QueryValue, null | undefined>))}`,
      );
    }
  };

  for (const [key, value] of Object.entries(query)) add(key, value);
  return pairs.join("&");
}

/** Replaces `{name}` placeholders in `path` with the encoded values of `params`. */
export function serializePath(
  path: string,
  params: Record<string, unknown> | undefined,
): string {
  if (!params) return path;
  return path.replace(/\{([^}]+)\}/g, (match, name: string) => {
    const value = params[name];
    return value === undefined || value === null
      ? match
      : encode(serializeValue(value as Exclude<QueryValue, null | undefined>));
  });
}

const isRawBody = (body: unknown) =>
  typeof body === "string" ||
  body instanceof FormData ||
  body instanceof URLSearchParams ||
  body instanceof Blob ||
  body instanceof ArrayBuffer;

/** Copies `source` to `target`; values that are `undefined` or `null` are skipped. */
const applyHeaders = (target: Headers, source?: HeadersInput) => {
  if (!source) return;
  if (source instanceof Headers || Array.isArray(source)) {
    for (const [name, value] of new Headers(source)) target.set(name, value);
    return;
  }
  for (const [name, value] of Object.entries(source)) {
    if (value !== undefined && value !== null) target.set(name, String(value));
  }
};

interface RequestInitLoose {
  params?: { query?: unknown; path?: Record<string, unknown> };
  body?: unknown;
  headers?: HeadersInput;
  signal?: AbortSignal;
}

/**
 * A small typed fetch client with the call shape of `openapi-fetch`:
 *
 * ```ts
 * const client = createClient<paths>({ baseUrl: "https://api.example.com/v1" });
 * const { data, error, response } = await client.GET("/items/{id}", {
 *   params: { path: { id: "1" }, query: { expand: true } },
 *   headers: { "x-api-key": key },
 * });
 * ```
 *
 * - Non-2xx responses resolve with `error` (the parsed body) instead of throwing.
 * - Network errors reject, so `.catch()` them where needed.
 * - Bodies are parsed as JSON; an empty body (`204`, `content-length: 0`)
 *   gives `data: undefined`.
 *
 * `Paths` is a `paths` interface from the generated schema.
 */
export function createClient<Paths>(
  options: ClientOptions = {},
): Client<Paths> {
  const baseUrl = (options.baseUrl ?? "").replace(/\/+$/, "");

  const request =
    (method: HttpMethod) => async (url: string, init?: RequestInitLoose) => {
      const query = serializeQuery(init?.params?.query);
      const href = `${baseUrl}${serializePath(url, init?.params?.path)}${query ? `?${query}` : ""}`;

      const headers = new Headers();
      applyHeaders(headers, options.headers);
      applyHeaders(headers, init?.headers);

      let body: BodyInit | undefined;
      if (init?.body !== undefined) {
        if (isRawBody(init.body)) {
          body = init.body as BodyInit;
        } else {
          body = JSON.stringify(init.body);
          if (!headers.has("content-type")) {
            headers.set("content-type", "application/json");
          }
        }
      }

      const fetchFn = options.fetch ?? globalThis.fetch;
      const response = await fetchFn(href, {
        method: method.toUpperCase(),
        headers,
        body,
        signal: init?.signal,
      });

      const empty =
        response.status === 204 ||
        response.headers.get("content-length") === "0";

      const text = empty || method === "head" ? "" : await response.text();

      if (response.ok) {
        return { data: text ? JSON.parse(text) : undefined, response };
      }

      let error: unknown = text;
      try {
        error = JSON.parse(text);
      } catch {
        // not JSON, keep the text
      }
      return { error, response };
    };

  return {
    GET: request("get") as unknown as MethodFn<Paths, "get">,
    PUT: request("put") as unknown as MethodFn<Paths, "put">,
    POST: request("post") as unknown as MethodFn<Paths, "post">,
    DELETE: request("delete") as unknown as MethodFn<Paths, "delete">,
    OPTIONS: request("options") as unknown as MethodFn<Paths, "options">,
    HEAD: request("head") as unknown as MethodFn<Paths, "head">,
    PATCH: request("patch") as unknown as MethodFn<Paths, "patch">,
  };
}
