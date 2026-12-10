/* TODO: this should come from the filters API; see issue: ... */
export const EXPLICIT_FALSE_FILTERS = ["publiccode"];

/** Label for the "false" state of each filter in `EXPLICIT_FALSE_FILTERS` (same order). */
const EXPLICIT_FALSE_NEGATE_LABELS = ["Heeft geen publiccode.yml"];

/**
 * Marks the filters in `EXPLICIT_FALSE_FILTERS` as explicit-false toggles and
 * gives them a `[label, negatedLabel]` tuple as label.
 */
export const applyExplicitFalseFilters = <
  T extends { key: string; label: unknown },
>(
  facets: T[] | null | undefined,
) =>
  facets?.map((facet) =>
    EXPLICIT_FALSE_FILTERS.includes(facet.key)
      ? {
          ...facet,
          isExplicitFalse: true,
          label: [
            facet.label,
            EXPLICIT_FALSE_NEGATE_LABELS[
              EXPLICIT_FALSE_FILTERS.indexOf(facet.key)
            ],
          ],
        }
      : facet,
  );
