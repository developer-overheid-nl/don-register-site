const SORT_VALUE = /^([\w.-]+):(asc|desc)$/;

/**
 * Turns the combined sort choice of a form without JavaScript (`sort=title:asc`) into the
 * `sortBy` and `sortOrder` params, replacing existing ones, and removes `sort`. An invalid value is
 * dropped. Changes `searchParams` in place.
 *
 * @returns `true` when the params changed, so the caller can redirect to the clean URL
 */
export const normalizeSortParam = (
  searchParams: URLSearchParams,
  key = "sort",
) => {
  if (!searchParams.has(key)) {
    return false;
  }

  const match = SORT_VALUE.exec(searchParams.get(key) ?? "");
  searchParams.delete(key);

  if (match) {
    searchParams.set("sortBy", match[1] as string);
    searchParams.set("sortOrder", match[2] as string);
  }

  return true;
};
