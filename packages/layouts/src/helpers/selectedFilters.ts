import type { SelectedFiltersMap } from "@developer-overheid-nl/don-register-components";

/**
 * First element of a key or value, which are `[value, label]` tuples when the
 * selected filters are built with labels.
 */
export const firstOf = (item: string | [string, ...unknown[]]) =>
  Array.isArray(item) ? item[0] : item;

/**
 * Flat `[name, value]` pairs of the selected filters, for building a query string or form data.
 * Labels are left out.
 */
export const selectedFiltersToEntries = (
  filters: Partial<SelectedFiltersMap> | null | undefined,
): [string, string][] => {
  const entries: [string, string][] = [];

  for (const [key, values] of filters?.entries?.() ?? []) {
    for (const value of values) {
      entries.push([firstOf(key), firstOf(value)]);
    }
  }

  return entries;
};
