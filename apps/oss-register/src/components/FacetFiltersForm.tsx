import { actions, isInputError } from "astro:actions";
import { withState } from "@astrojs/react/actions";
import {
  Button,
  FacetFilters,
  type FilterData,
  getSelectedFiltersMap,
  Icon,
  Overlay,
  type SelectedFiltersMap,
} from "@developer-overheid-nl/don-register-components";
import { useStore } from "@nanostores/react";
import clsx from "clsx";
import {
  type MouseEvent,
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
} from "react";
import { applyExplicitFalseFilters } from "../helpers/explicitFalseFilters";
import { pushLocation } from "../helpers/pushLocation";
import { $selectedFilters, $sort } from "../store/repositories";
import styles from "./FacetFiltersForm.module.css";

/** Time in ms after the last filter change before the filters are applied automatically. */
const AUTO_APPLY_DELAY_MS = 900;

interface FacetFiltersFormProps {
  filters: FilterData[];
  action: string;
  method: string;
  labels: {
    filtersTitle: string;
    filterButtonLabel: string;
  };
  explicitFalseFilters?: string[];
  hiddenFields?: [string, string][];
}

const FacetFiltersForm = (props: FacetFiltersFormProps) => {
  // const selectedFilters = useStore($selectedFilters);
  const formRef = useRef<HTMLFormElement>(null);
  const {
    filters,
    action: formAction,
    method: formMethod,
    labels,
    explicitFalseFilters,
    hiddenFields: initialHiddenFields = [],
  } = props;
  const { sortBy, sortOrder } = useStore($sort);

  // The sorting can change client-side, so it follows the store instead of the initial props
  const hiddenFields = initialHiddenFields.filter(
    ([name]) => name !== "sortBy" && name !== "sortOrder",
  );
  if (sortBy) {
    hiddenFields.push(["sortBy", sortBy]);
  }
  if (sortOrder) {
    hiddenFields.push(["sortOrder", sortOrder]);
  }
  const [{ data, error }, action, pending] = useActionState(
    withState(actions.getFilters),
    {
      data: filters,
      error: undefined,
    },
  );
  const [touched, setTouched] = useState(pending);

  if (!touched && pending) {
    setTouched(true);
  }

  const _inputErrors = isInputError(error) ? error.fields : {};

  const handleChange = () => {
    startTransition(() => {
      if (formRef.current) {
        const formData = new FormData(formRef.current);
        action(formData);
      }
    });
  };

  const updateStore = () => {
    const newFacetFilters = applyExplicitFalseFilters(data);

    const selectedFiltersMap = getSelectedFiltersMap(
      newFacetFilters as unknown as FilterData[],
      true,
    );

    $selectedFilters.set(selectedFiltersMap);

    return selectedFiltersMap;
  };

  /**
   * Replaces the filter params in the browser location with the selected
   * filters, keeping other params (search, sorting) and without a page reload.
   */
  const updateLocation = (selectedFiltersMap: SelectedFiltersMap) => {
    pushLocation((searchParams) => {
      for (const facet of data ?? []) {
        searchParams.delete(facet.key);
      }

      for (const [key, values] of selectedFiltersMap) {
        const name = Array.isArray(key) ? key[0] : key;
        for (const value of values) {
          searchParams.append(name, Array.isArray(value) ? value[0] : value);
        }
      }
    });

    setTouched(false);
  };

  const applyFilters = () => updateLocation(updateStore());

  // Apply the filters automatically once the facets have settled, so a series of
  // changes results in a single update.
  useEffect(() => {
    // Nothing changed yet (still the initial data), or a request is in flight
    if (data === filters || pending) {
      return;
    }

    const timer = setTimeout(applyFilters, AUTO_APPLY_DELAY_MS);
    return () => clearTimeout(timer);
  }, [data, filters, pending]);

  const handleSubmit = (evt: MouseEvent<HTMLButtonElement>) => {
    evt.stopPropagation();
    evt.preventDefault();

    applyFilters();
  };

  return (
    <div className="facet-filters-wrapper">
      <form
        id="get-filters"
        className={styles.facetFiltersForm}
        ref={formRef}
        action={formAction}
        method={formMethod}
      >
        {hiddenFields.map(([name, value], index) => (
          <input
            key={`${name}-${value}-${index}`}
            type="hidden"
            name={name}
            value={value}
          />
        ))}
        <Overlay active={pending} />
        <FacetFilters
          id="facetfilters"
          title={labels.filtersTitle}
          filters={data}
          explicitFalseFilters={explicitFalseFilters}
          onFilterChange={handleChange}
        />
        <Button
          appearance="primary-action-button"
          type="submit"
          className={clsx(styles.filterButton, touched && styles.touched)}
          disabled={pending}
          title="Enter ↵"
          onClick={handleSubmit}
        >
          {labels?.filterButtonLabel}
          <Icon name="trechter" slot="icon" width="1.5rem" height="1.5rem" />
        </Button>
      </form>
    </div>
  );
};

export default FacetFiltersForm;
