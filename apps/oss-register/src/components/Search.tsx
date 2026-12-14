import {
  Search as BaseSearch,
  type SearchProps,
} from "@developer-overheid-nl/don-register-components";
import { getFilterQuery } from "@developer-overheid-nl/don-register-layouts/helpers";
import { useStore } from "@nanostores/react";
import { $selectedFilters, $sort } from "../store/repositories";

/**
 * Connects the generic `Search` to the stores, so a search keeps the filters and sorting
 * that were changed client-side.
 */
const Search = (props: Omit<SearchProps, "hiddenFields">) => {
  const filters = useStore($selectedFilters);
  const { sortBy, sortOrder } = useStore($sort);

  const hiddenFields = [...getFilterQuery({ filters, sortBy, sortOrder })];

  return <BaseSearch {...props} hiddenFields={hiddenFields} />;
};

export default Search;
