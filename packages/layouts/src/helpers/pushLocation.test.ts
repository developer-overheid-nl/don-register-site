import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getLocationUrl, pushFilters, pushLocation } from "./pushLocation";

describe("pushLocation", () => {
  const pushState = vi.fn();
  const addEventListener = vi.fn();
  const reload = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("window", {
      location: {
        href: "https://example.org/apis/pagina/3?q=a&sortBy=title",
        origin: "https://example.org",
        pathname: "/apis/pagina/3",
        search: "?q=a&sortBy=title",
        reload,
      },
      history: { pushState },
      addEventListener,
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    pushState.mockReset();
    addEventListener.mockReset();
    reload.mockReset();
  });

  it("reloads on the back button, because the filters and items would stay as they were", async () => {
    // A fresh module, which adds its listener when the page loads (also after a reload, when
    // the entries pushed before are still the same page for the browser)
    vi.resetModules();
    const { pushLocation: push } = await import("./pushLocation");

    expect(addEventListener).toHaveBeenCalledTimes(1);
    expect(addEventListener.mock.calls[0]?.[0]).toBe("popstate");
    const onPopState = addEventListener.mock.calls[0]?.[1] as () => void;

    push((searchParams) => searchParams.set("sortBy", "version"));
    push((searchParams) => searchParams.set("q", "b"));

    // Back to the location before the pushes
    onPopState();
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("does not reload when only the hash changes", async () => {
    vi.resetModules();
    const { pushLocation: push } = await import("./pushLocation");

    const onPopState = addEventListener.mock.calls[0]?.[1] as () => void;
    push((searchParams) => searchParams.set("sortBy", "version"));

    // The browser is at the location of the last push, only the hash differs
    window.location.pathname = "/apis/pagina/1";
    window.location.search = "?q=a&sortBy=version";
    onPopState();

    expect(reload).not.toHaveBeenCalled();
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
