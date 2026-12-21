import { describe, expect, it, vi } from "vitest";
import { createClient, serializePath, serializeQuery } from "./createClient";
import type { OperationFromHeyApi } from "./types";

// The shapes that @hey-api/openapi-ts generates.
type ListData = {
  body?: never;
  path?: never;
  query?: { page?: number; organisation?: string[] };
  url: "/items";
};
type ListResponses = { 200: { id: string }[] };
type ListErrors = { 400: { title: string } };

type GetData = {
  body?: never;
  path: { id: string };
  query?: never;
  url: "/items/{id}";
};
type GetResponses = { 200: { id: string } };

type CreateData = {
  body: { email: string };
  path?: never;
  query?: never;
  url: "/items";
};
type CreateResponses = { 201: { apiKey: string } };

interface paths {
  "/items": {
    get: OperationFromHeyApi<ListData, ListResponses, ListErrors>;
    post: OperationFromHeyApi<CreateData, CreateResponses, never>;
  };
  "/items/{id}": {
    get: OperationFromHeyApi<GetData, GetResponses, never>;
  };
}

const json = (body: unknown, init?: ResponseInit) =>
  new Response(JSON.stringify(body), {
    headers: { "content-type": "application/json" },
    ...init,
  });

const setup = (response: Response | (() => Response)) => {
  const fetch = vi.fn(
    async (_url: string | URL | Request, _init?: RequestInit) =>
      typeof response === "function" ? response() : response.clone(),
  );
  const client = createClient<paths>({
    baseUrl: "https://api.test/v1/",
    headers: { "x-default": "1" },
    fetch: fetch as unknown as typeof globalThis.fetch,
  });
  return { client, fetch };
};

describe("serializeQuery", () => {
  it("repeats array keys and skips empty values", () => {
    expect(
      serializeQuery({ a: ["x", "y"], b: undefined, c: null, d: 0, e: false }),
    ).toBe("a=x&a=y&d=0&e=false");
  });

  it("encodes with %20 and escapes reserved characters", () => {
    expect(serializeQuery({ q: "a b&c" })).toBe("q=a%20b%26c");
  });

  it("flattens nested objects and formats dates", () => {
    expect(
      serializeQuery({ o: { k: 1 }, d: new Date("2026-01-02T03:04:05Z") }),
    ).toBe("k=1&d=2026-01-02T03%3A04%3A05.000Z");
  });

  it("returns an empty string for no query", () => {
    expect(serializeQuery(undefined)).toBe("");
  });
});

describe("serializePath", () => {
  it("substitutes and encodes path params", () => {
    expect(serializePath("/items/{id}", { id: "a/b c" })).toBe(
      "/items/a%2Fb%20c",
    );
  });

  it("leaves unknown placeholders untouched", () => {
    expect(serializePath("/items/{id}", {})).toBe("/items/{id}");
  });
});

describe("createClient", () => {
  it("builds the url from baseUrl, path params and query", async () => {
    const { client, fetch } = setup(json({ id: "1" }));
    await client.GET("/items/{id}", { params: { path: { id: "1" } } });
    await client.GET("/items", {
      params: { query: { page: 2, organisation: ["a", "b"] } },
    });
    expect(fetch.mock.calls[0]?.[0]).toBe("https://api.test/v1/items/1");
    expect(fetch.mock.calls[1]?.[0]).toBe(
      "https://api.test/v1/items?page=2&organisation=a&organisation=b",
    );
  });

  it("returns data and the raw response on success", async () => {
    const { client } = setup(
      json([{ id: "1" }], { headers: { "x-total-count": "9" } }),
    );
    const { data, error, response } = await client.GET("/items");
    expect(data).toEqual([{ id: "1" }]);
    expect(error).toBeUndefined();
    expect(response.headers.get("x-total-count")).toBe("9");
  });

  it("returns the parsed body as error on a non-2xx status", async () => {
    const { client } = setup(json({ title: "Bad" }, { status: 400 }));
    const { data, error, response } = await client.GET("/items");
    expect(data).toBeUndefined();
    expect(error).toEqual({ title: "Bad" });
    expect(response.status).toBe(400);
  });

  it("returns the text as error when the body is not JSON", async () => {
    const { client } = setup(new Response("boom", { status: 502 }));
    const { error } = await client.GET("/items");
    expect(error).toBe("boom");
  });

  it("gives undefined data for an empty 204", async () => {
    const { client } = setup(() => new Response(null, { status: 204 }));
    const { data, error } = await client.GET("/items");
    expect(data).toBeUndefined();
    expect(error).toBeUndefined();
  });

  it("merges default and request headers, request wins", async () => {
    const { client, fetch } = setup(json([]));
    await client.GET("/items", {
      headers: { "x-api-key": "k", "x-default": "2" },
    });
    const headers = fetch.mock.calls[0]?.[1]?.headers as Headers;
    expect(headers.get("x-api-key")).toBe("k");
    expect(headers.get("x-default")).toBe("2");
  });

  it("skips undefined and null header values", async () => {
    const { client, fetch } = setup(json([]));
    await client.GET("/items", {
      headers: { "x-api-key": undefined, "x-null": null, "x-num": 5 },
    });
    const headers = fetch.mock.calls[0]?.[1]?.headers as Headers;
    expect(headers.has("x-api-key")).toBe(false);
    expect(headers.has("x-null")).toBe(false);
    expect(headers.get("x-num")).toBe("5");
  });

  it("sends a JSON body with a content-type", async () => {
    const { client, fetch } = setup(json({ apiKey: "abc" }, { status: 201 }));
    const { data } = await client.POST("/items", {
      body: { email: "a@b.nl" },
    });
    const init = fetch.mock.calls[0]?.[1];
    expect(init?.method).toBe("POST");
    expect(init?.body).toBe('{"email":"a@b.nl"}');
    expect(
      ((init?.headers ?? new Headers()) as Headers).get("content-type"),
    ).toBe("application/json");
    expect(data?.apiKey).toBe("abc");
  });

  it("rejects on a network error", async () => {
    const fetch = vi.fn().mockRejectedValue(new TypeError("fetch failed"));
    const client = createClient<paths>({ fetch });
    await expect(client.GET("/items")).rejects.toThrow("fetch failed");
  });

  it("types the calls", () => {
    const { client } = setup(json([]));
    const calls = async () => {
      // @ts-expect-error unknown path
      await client.GET("/nope");
      // @ts-expect-error path param is required
      await client.GET("/items/{id}");
      // @ts-expect-error path param has the wrong key
      await client.GET("/items/{id}", { params: { path: { slug: "x" } } });
      // @ts-expect-error query value has the wrong type
      await client.GET("/items", { params: { query: { page: "x" } } });
      // @ts-expect-error body is required
      await client.POST("/items");
      // @ts-expect-error no POST on this path
      await client.POST("/items/{id}", { params: { path: { id: "1" } } });

      const { data, error } = await client.GET("/items");
      if (error) {
        const title: string = error.title;
        return title;
      }
      const first: string | undefined = data[0]?.id;
      return first;
    };
    expect(calls).toBeTypeOf("function");
  });
});
