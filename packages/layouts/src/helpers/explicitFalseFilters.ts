export interface ExplicitFalseConfig {
  /** Keys of the filters that have an explicit `false` state, e.g. `["publiccode"]` */
  keys: string[];
  /** Label for the `false` state of each key in `keys` (same order) */
  negateLabels: string[];
}

/**
 * Marks the filters in `keys` as explicit-false toggles and gives them a
 * `[label, negatedLabel]` tuple as label.
 */
export const applyExplicitFalseFilters = <
  T extends { key: string; label: unknown },
>(
  facets: T[] | null | undefined,
  { keys, negateLabels }: ExplicitFalseConfig,
) =>
  facets?.map((facet) =>
    keys.includes(facet.key)
      ? {
          ...facet,
          isExplicitFalse: true,
          label: [facet.label, negateLabels[keys.indexOf(facet.key)]],
        }
      : facet,
  );
