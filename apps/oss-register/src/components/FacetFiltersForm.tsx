import { actions } from "astro:actions";
import { withState } from "@astrojs/react/actions";
import {
  FacetFiltersForm as BaseFacetFiltersForm,
  type FacetFiltersFormProps,
  type FilterData,
  getSelectedFiltersMap,
} from "@developer-overheid-nl/don-register-components";
import {
  applyExplicitFalseFilters,
  pushFilters,
  withSortFields,
} from "@developer-overheid-nl/don-register-layouts/helpers";
import { useStore } from "@nanostores/react";
import { EXPLICIT_FALSE } from "../helpers/explicitFalseFilters";
import { $selectedFilters, $sort } from "../store/repositories";

const getFilters = withState(actions.getFilters);

/**
 * Connects the generic `FacetFiltersForm` to the stores, so the filters are applied (in the
 * stores and the browser location) without a page reload.
 */
const FacetFiltersForm = (
  props: Omit<FacetFiltersFormProps, "getFilters" | "onApply">,
) => {
  const sort = useStore($sort);

  const handleApply = (facets: FilterData[]) => {
    const selectedFilters = getSelectedFiltersMap(
      applyExplicitFalseFilters(facets, EXPLICIT_FALSE) as FilterData[],
      true,
    );

    $selectedFilters.set(selectedFilters);
    pushFilters(
      facets.map(({ key }) => key),
      selectedFilters,
    );
  };

  return (
    <BaseFacetFiltersForm
      {...props}
      // The sorting can change client-side, so it follows the store instead of the initial props
      hiddenFields={withSortFields(props.hiddenFields ?? [], sort)}
      getFilters={getFilters}
      onApply={handleApply}
    />
  );
};

export default FacetFiltersForm;
