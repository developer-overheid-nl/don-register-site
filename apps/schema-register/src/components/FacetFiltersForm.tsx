import { actions } from "astro:actions";
import { withState } from "@astrojs/react/actions";
import {
  FacetFiltersForm as BaseFacetFiltersForm,
  type FacetFiltersFormProps,
  type FilterData,
  getSelectedFiltersMap,
} from "@developer-overheid-nl/don-register-components";
import { pushFilters } from "@developer-overheid-nl/don-register-layouts/helpers";
import { $selectedFilters } from "../store/schemas";

const getFilters = withState(actions.getFilters);

/**
 * Connects the generic `FacetFiltersForm` to the store, so the filters are applied (in the
 * store and the browser location) without a page reload.
 */
const FacetFiltersForm = (
  props: Omit<FacetFiltersFormProps, "getFilters" | "onApply">,
) => {
  const handleApply = (facets: FilterData[]) => {
    const selectedFilters = getSelectedFiltersMap(facets, true);

    $selectedFilters.set(selectedFilters);
    pushFilters(
      facets.map(({ key }) => key),
      selectedFilters,
    );
  };

  return (
    <BaseFacetFiltersForm
      {...props}
      getFilters={getFilters}
      onApply={handleApply}
    />
  );
};

export default FacetFiltersForm;
