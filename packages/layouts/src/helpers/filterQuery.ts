import type { SelectedFiltersMap } from "@developer-overheid-nl/don-register-components";
import { selectedFiltersToEntries } from "./selectedFilters";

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
  /** Keys of the filters that have an explicit `false` state, see `applyExplicitFalseFilters` */
  explicitFalseFilters?: string[];
}

/**
 * Builds the query string of an overview for the current filters, search term and sorting,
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
  explicitFalseFilters = [],
}: FilterQueryOptions) => {
  const searchParams = new URLSearchParams();

  if (!withoutFilters) {
    if (searchTerm !== undefined && !withoutSearchTerm) {
      searchParams.append("q", searchTerm);
    }

    for (const [name, value] of selectedFiltersToEntries(filters)) {
      const isRemoved =
        withoutFilter?.[0] === name && withoutFilter?.[1] === value;

      if (!isRemoved) {
        searchParams.append(name, value);
      } else if (explicitFalseFilters.includes(name)) {
        searchParams.append(name, value === "true" ? "false" : "true");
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
