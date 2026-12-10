/**
 * Changes the query params of the browser location without a page reload.
 * Other params (search, filters, sorting) are kept by the caller's `mutate`.
 * The result set changes, so the location always goes back to the first page.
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
  }
};
