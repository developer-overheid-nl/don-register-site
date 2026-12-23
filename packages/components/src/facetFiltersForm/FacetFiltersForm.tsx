import clsx from "clsx";
import {
  type MouseEvent,
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
} from "react";
import type { ActionState } from "../actionState";
import Button from "../button/Button";
import FacetFilters, { type FilterData } from "../facetFilters/FacetFilters";
import Icon from "../iconsSprite/Icon";
import Overlay from "../overlay/Overlay";
import styles from "./styles.module.css";

/** Time in ms after the last filter change before the filters are applied automatically. */
export const AUTO_APPLY_DELAY_MS = 900;

/** State of `getFilters`: the facets, or an error when they could not be refreshed. */
export type FacetFiltersFormState = ActionState<FilterData[]>;

export interface FacetFiltersFormProps {
  /** The facets as rendered by the server */
  filters: FilterData[];
  /** URL the form is submitted to without JavaScript */
  action: string;
  method: string;
  labels: {
    filtersTitle: string;
    filterButtonLabel: string;
  };
  /** Keys of the toggle filters that have an explicit `false` option */
  explicitFalseFilters?: string[];
  /** Params that are submitted along with the filters, e.g. the search term and sorting */
  hiddenFields?: [string, string][];
  /**
   * Refreshes the facets after a filter changed, e.g. an Astro action wrapped with
   * `withState`. Without it the form only works as a plain form.
   */
  getFilters?: (
    state: FacetFiltersFormState,
    formData: FormData,
  ) => FacetFiltersFormState | Promise<FacetFiltersFormState>;
  /**
   * Called with the refreshed facets once the filters have settled (after
   * `autoApplyDelay`) or when the button is pressed. When provided, the form is not
   * submitted, so the consumer decides how to apply the filters (e.g. update a store and the
   * location). Without it the form is submitted as a normal request.
   */
  onApply?: (facets: FilterData[]) => void;
  /** Time in ms after the last change before `onApply` is called */
  autoApplyDelay?: number;
}

const keepState = (state: FacetFiltersFormState) => state;

const FacetFiltersForm = ({
  filters,
  action: formAction,
  method: formMethod,
  labels,
  explicitFalseFilters,
  hiddenFields = [],
  getFilters,
  onApply,
  autoApplyDelay = AUTO_APPLY_DELAY_MS,
}: FacetFiltersFormProps) => {
  const formRef = useRef<HTMLFormElement>(null);
  const [{ data }, action, pending] = useActionState<
    FacetFiltersFormState,
    FormData
  >(getFilters ?? keepState, {
    data: filters,
    error: undefined,
  });
  const [touched, setTouched] = useState(pending);

  if (!touched && pending) {
    setTouched(true);
  }

  // The latest callback, so a new function on each render doesn't restart the timer
  const onApplyRef = useRef(onApply);
  onApplyRef.current = onApply;

  const apply = () => {
    if (data) {
      onApplyRef.current?.(data);
    }
    setTouched(false);
  };

  // Apply the filters automatically once the facets have settled, so a series of
  // changes results in a single update.
  // biome-ignore lint/correctness/useExhaustiveDependencies: apply only changes with data
  useEffect(() => {
    // No consumer, nothing changed yet (still the initial data), or a request is in flight
    if (!onApplyRef.current || data === filters || pending) {
      return;
    }

    const timer = setTimeout(apply, autoApplyDelay);
    return () => clearTimeout(timer);
  }, [data, filters, pending, autoApplyDelay]);

  const handleChange = () => {
    if (!getFilters) {
      return;
    }

    startTransition(() => {
      if (formRef.current) {
        action(new FormData(formRef.current));
      }
    });
  };

  const handleSubmit = (evt: MouseEvent<HTMLButtonElement>) => {
    if (!onApply) {
      return;
    }

    evt.stopPropagation();
    evt.preventDefault();

    apply();
  };

  return (
    <div className="facet-filters-wrapper">
      <form
        id="get-filters"
        className={clsx(styles.facetFiltersForm, onApply && styles.autoApply)}
        ref={formRef}
        action={formAction}
        method={formMethod}
      >
        {hiddenFields.map(([name, value], index) => (
          <input
            // biome-ignore lint/suspicious/noArrayIndexKey: duplicate query params can share name and value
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
          filters={data ?? filters}
          explicitFalseFilters={explicitFalseFilters}
          onFilterChange={handleChange}
        />
        <Button
          appearance="primary-action-button"
          type="submit"
          className={clsx(styles.filterButton, touched && styles.touched)}
          htmlDisabled={pending}
          title="Enter ↵"
          iconEnd={
            <Icon name="trechter" width="1.5rem" height="1.5rem" aria-hidden />
          }
          onClick={handleSubmit}
        >
          {labels.filterButtonLabel}
        </Button>
      </form>
    </div>
  );
};

export default FacetFiltersForm;
