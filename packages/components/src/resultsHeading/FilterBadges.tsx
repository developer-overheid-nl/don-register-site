import type { PropsWithChildren } from "react";
import { I18nextProvider, useTranslation } from "react-i18next";
import BadgeList from "../badgeList/BadgeList";
import DataBadgeLink from "../dataBadgeLink/DataBadgeLink";
import type { SelectedFiltersMap } from "../facetFilters/types";
import i18n from "../i18n";
import Icon from "../iconsSprite/Icon";
import styles from "./FilterBadges.module.css";

/** What a badge link removes from the current query. */
export interface FilterBadgeLinkOptions {
  /** Leave out this filter value; explicit-false filters are toggled to the opposite value */
  withoutFilter?: [key: string, value: string];
  /** Leave out the search term */
  withoutSearchTerm?: boolean;
  /** Leave out all filters, and the search term */
  withoutFilters?: boolean;
}

export interface FilterBadgesProps {
  /** Selected filters, built with labels (`getSelectedFiltersMap(filters, true)`) */
  filters: Partial<SelectedFiltersMap> | null | undefined;
  searchTerm?: string;
  /** URL of the overview without what the options leave out, followed when a badge is clicked */
  getHref: (options: FilterBadgeLinkOptions) => string;
}

/**
 * The selected filters and search term as badges that remove themselves when followed.
 * The links work without JavaScript.
 */
const FilterBadges = ({ filters, searchTerm, getHref }: FilterBadgesProps) => {
  const { t } = useTranslation();

  return (
    <BadgeList table role="menu" aria-label={t("components.current-filters")}>
      {[...(filters?.entries?.() ?? [])].map(([key, filter]) => {
        const [name, label] = Array.isArray(key) ? key : [key, key];

        return (
          <li key={name} data-key={name}>
            <small className="label" id={name}>
              {label}:
            </small>
            {filter.map((item) => {
              const [value, valueLabel, count] = Array.isArray(item)
                ? item
                : [item, item];
              // A selected value without items in the current results
              const noItems = count === 0;

              return (
                <DataBadgeLink
                  icon={<Icon name="kruis-inline" />}
                  key={value}
                  appearance="subtle"
                  helperText={t("components.remove-filter")}
                  href={getHref({ withoutFilter: [name, value] })}
                  role="menuitem"
                >
                  {noItems ? (
                    <>
                      <span className={styles.noItems}>{valueLabel}</span>
                      <span className="sr-only">
                        {" "}
                        {t("components.no-items")}
                      </span>
                    </>
                  ) : (
                    valueLabel
                  )}
                </DataBadgeLink>
              );
            })}
          </li>
        );
      })}
      {!!searchTerm && (
        // biome-ignore-start lint/a11y/useSemanticElements: fieldset would not be correct
        // axe-linter-disable-next-line aria-allowed-role
        <li role="group" aria-labelledby="search-term">
          <small className="label" id="search-term">
            {t("components.search-term")}:
          </small>
          <DataBadgeLink
            icon={<Icon name="kruis-inline" />}
            appearance="subtle"
            href={getHref({ withoutSearchTerm: true })}
            role="menuitem"
          >
            {searchTerm}
          </DataBadgeLink>
        </li>
        // biome-ignore-end lint/a11y/useSemanticElements: fieldset would not be correct
      )}
      {(filters?.size ?? 0) > 1 && (
        <li className={styles.deselectAll}>
          <DataBadgeLink
            icon={<Icon name="kruis-inline" />}
            appearance="link"
            href={getHref({ withoutFilters: true })}
            role="menuitem"
          >
            {t("components.remove-all-filters")}
          </DataBadgeLink>
        </li>
      )}
    </BadgeList>
  );
};

const TranslatedFilterBadges = (
  props: PropsWithChildren<FilterBadgesProps>,
) => (
  <I18nextProvider i18n={i18n}>
    <FilterBadges {...props} />
  </I18nextProvider>
);

export default TranslatedFilterBadges;
