import type { SelectedFiltersMap } from "@developer-overheid-nl/don-register-components";
import { selectedFiltersToEntries } from "./selectedFilters";

let currentRoute = "";

const getRoute = () => window.location.pathname + window.location.search;

/**
 * The browser location changes without a page reload when the filters, sorting or search change.
 * The back and forward buttons only change the location back; the filters, facets, items and
 * forms still show the other state. Reload so the page is rendered for the location it is at.
 * Moving between entries that differ in the hash only is left alone.
 *
 * This is registered when the page loads, not at the first push: after a reload the browser
 * still treats the entries that were pushed before it as the same page, so a second step
 * back is a `popstate` again.
 */
if (typeof window !== "undefined") {
  currentRoute = getRoute();

  window.addEventListener("popstate", () => {
    if (getRoute() !== currentRoute) {
      window.location.reload();
    }
  });
}

/**
 * Changes the query params of the browser location without a page reload.
 * Other params (search, filters, sorting) are kept by the caller's `mutate`.
 * The result set changes, so the location always goes back to the first page.
 * The back button reloads the page for the previous location.
 */
export const pushLocation = (
  mutate: (searchParams: URLSearchParams) => void,
) => {
  const url = new URL(window.location.href);

  mutate(url.searchParams);

  url.pathname = url.pathname.replace(/\/pagina\/\d+/, "/pagina/1");

  // Avoid duplicate history entries
  if (url.href !== window.location.href) {
    window.history.pushState(null, "", url);
    currentRoute = url.pathname + url.search;
  }
};

/**
 * Replaces the filter params in the browser location with the selected filters, keeping other
 * params (search, sorting) and without a page reload.
 *
 * @param facetKeys Keys of all filters, so deselected filters are removed
 */
export const pushFilters = (facetKeys: string[], filters: SelectedFiltersMap) =>
  pushLocation((searchParams) => {
    for (const key of facetKeys) {
      searchParams.delete(key);
    }

    for (const [name, value] of selectedFiltersToEntries(filters)) {
      searchParams.append(name, value);
    }
  });

/**
 * The browser location as URL, with the path of the route when given. The location can be the
 * unrewritten `/repositories`, which breaks relative page links; the query is always the browser's,
 * which `pushLocation` keeps up to date.
 */
export const getLocationUrl = (pathname?: string) => {
  const url = new URL(
    pathname ?? window.location.pathname,
    window.location.origin,
  );
  url.search = window.location.search;

  return url;
};
