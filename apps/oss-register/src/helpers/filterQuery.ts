import type { SelectedFiltersMap } from "@developer-overheid-nl/don-register-components";
import { EXPLICIT_FALSE_FILTERS } from "./explicitFalseFilters";

/** Key/value of a filter entry, which are `[value, label]` tuples when built withLabels. */
const firstOf = (item: string | [string, string]) =>
  Array.isArray(item) ? item[0] : item;

export interface FilterQueryOptions {
  filters: Partial<SelectedFiltersMap> | null | undefined;
  searchTerm?: string;
  sortBy?: string;
  sortOrder?: string;
  /** Leave out this search term */
  withoutSearchTerm?: boolean;
  /** Leave out this filter value; explicit-false filters are toggled to the opposite value instead */
  withoutFilter?: [key: string, value: string];
  /** Leave out all filters, and the search term */
  withoutFilters?: boolean;
}

/**
 * Builds the query string of the overview for the current filters, search term and sorting,
 * e.g. for the links that remove a filter.
 */
export const getFilterQuery = ({
  filters,
  searchTerm,
  sortBy,
  sortOrder,
  withoutSearchTerm = false,
  withoutFilter,
  withoutFilters = false,
}: FilterQueryOptions) => {
  const searchParams = new URLSearchParams();

  if (!withoutFilters) {
    if (searchTerm !== undefined && !withoutSearchTerm) {
      searchParams.append("q", searchTerm);
    }

    for (const [key, values] of filters?.entries?.() ?? []) {
      const name = firstOf(key);

      for (const item of values) {
        const value = firstOf(item);
        const isRemoved =
          withoutFilter?.[0] === name && withoutFilter?.[1] === value;

        if (!isRemoved) {
          searchParams.append(name, value);
        } else if (EXPLICIT_FALSE_FILTERS.includes(name)) {
          searchParams.append(name, value === "true" ? "false" : "true");
        }
      }
    }
  }

  if (sortBy) {
    searchParams.append("sortBy", sortBy);
  }
  if (sortOrder) {
    searchParams.append("sortOrder", sortOrder);
  }

  return searchParams;
};
