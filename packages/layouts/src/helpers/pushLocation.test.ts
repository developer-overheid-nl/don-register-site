import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getLocationUrl, pushFilters, pushLocation } from "./pushLocation";

describe("pushLocation", () => {
  const pushState = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("window", {
      location: {
        href: "https://example.org/apis/pagina/3?q=a&sortBy=title",
        origin: "https://example.org",
        pathname: "/apis",
        search: "?q=a&sortBy=title",
      },
      history: { pushState },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    pushState.mockReset();
  });

  it("changes the params, keeps the others and goes back to the first page", () => {
    pushLocation((searchParams) => searchParams.set("sortBy", "version"));

    expect(pushState).toHaveBeenCalledTimes(1);
    expect(String(pushState.mock.calls[0]?.[2])).toBe(
      "https://example.org/apis/pagina/1?q=a&sortBy=version",
    );
  });

  it("does not add a history entry when nothing changes", () => {
    window.location.href = "https://example.org/apis/pagina/1?q=a";

    pushLocation(() => {});

    expect(pushState).not.toHaveBeenCalled();
  });

  it("replaces the filters and keeps the search term and sorting", () => {
    window.location.href =
      "https://example.org/apis/pagina/2?q=a&type=old&sortBy=title";

    pushFilters(
      ["type", "status"],
      new Map([[["type", "Type"], [["new", "Nieuw"]]]]),
    );

    expect(String(pushState.mock.calls[0]?.[2])).toBe(
      "https://example.org/apis/pagina/1?q=a&sortBy=title&type=new",
    );
  });
});

describe("getLocationUrl", () => {
  beforeEach(() => {
    vi.stubGlobal("window", {
      location: {
        origin: "https://example.org",
        pathname: "/apis",
        search: "?q=a",
      },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("uses the path of the route and the query of the location", () => {
    expect(getLocationUrl("/apis/pagina/2").href).toBe(
      "https://example.org/apis/pagina/2?q=a",
    );
    expect(getLocationUrl().href).toBe("https://example.org/apis?q=a");
  });
});
