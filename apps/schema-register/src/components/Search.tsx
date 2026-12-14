import {
  Search as BaseSearch,
  type SearchProps,
} from "@developer-overheid-nl/don-register-components";
import { getFilterQuery } from "@developer-overheid-nl/don-register-layouts/helpers";
import { useStore } from "@nanostores/react";
import { $selectedFilters } from "../store/schemas";

/**
 * Connects the generic `Search` to the stores, so a search keeps the filters
 * that were changed client-side.
 */
const Search = (props: Omit<SearchProps, "hiddenFields">) => {
  const filters = useStore($selectedFilters);

  const hiddenFields = [...getFilterQuery({ filters })];

  return <BaseSearch {...props} hiddenFields={hiddenFields} />;
};

export default Search;
