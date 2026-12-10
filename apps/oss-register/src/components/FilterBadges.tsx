import {
  BadgeList,
  DataBadgeLink,
  Icon,
} from "@developer-overheid-nl/don-register-components";
import i18n from "@developer-overheid-nl/don-register-components/i18n";
import { useStore } from "@nanostores/react";
import { getFilterQuery } from "../helpers/filterQuery";
import "../helpers/registerAppTranslations";
import { $routingObj, $selectedFilters, $sort } from "../store/repositories";
import styles from "./FilterBadges.module.css";

const { t } = i18n;

/**
 * The selected filters and search term as badges that remove themselves when followed,
 * kept in line with the store after filters change client-side.
 */
const FilterBadges = () => {
  const routingObj = useStore($routingObj);
  const selectedFilters = useStore($selectedFilters);
  const { sortBy, sortOrder } = useStore($sort);
  const searchTerm = routingObj?.query?.q;

  const getHref = (options: Parameters<typeof getFilterQuery>[0]) =>
    new URL(
      `/repositories?${getFilterQuery(options)}`,
      routingObj?.url,
    ).toString();

  const base = { filters: selectedFilters, searchTerm, sortBy, sortOrder };

  return (
    <BadgeList table role="menu" aria-label={t("components.current-filters")}>
      {[...(selectedFilters?.entries?.() ?? [])].map(([key, filter]) => {
        const [name, label] = Array.isArray(key) ? key : [key, key];

        return (
          <li key={name} data-key={name}>
            <small className="label" id={name}>
              {label}:
            </small>
            {filter.map((item) => {
              const [value, valueLabel] = Array.isArray(item)
                ? item
                : [item, item];

              return (
                <DataBadgeLink
                  icon={<Icon name="kruis-inline" />}
                  key={value}
                  appearance="subtle"
                  helperText={t("components.remove-filter")}
                  href={getHref({ ...base, withoutFilter: [name, value] })}
                  role="menuitem"
                >
                  {valueLabel}
                </DataBadgeLink>
              );
            })}
          </li>
        );
      })}
      {searchTerm !== undefined && (
        // biome-ignore-start lint/a11y/useSemanticElements: fieldset would not be correct
        // axe-linter-disable-next-line aria-allowed-role
        <li role="group" aria-labelledby="search-term">
          <small className="label" id="search-term">
            {t("components.search-term")}:
          </small>
          <DataBadgeLink
            icon={<Icon name="kruis-inline" />}
            appearance="subtle"
            href={getHref({ ...base, withoutSearchTerm: true })}
            role="menuitem"
          >
            {searchTerm}
          </DataBadgeLink>
        </li>
        // biome-ignore-end lint/a11y/useSemanticElements: fieldset would not be correct
      )}
      {(selectedFilters?.size ?? 0) > 1 && (
        <li className={styles.deselectAll}>
          <DataBadgeLink
            icon={<Icon name="kruis-inline" />}
            appearance="link"
            href={getHref({ ...base, withoutFilters: true })}
            role="menuitem"
          >
            {t("components.remove-all-filters")}
          </DataBadgeLink>
        </li>
      )}
    </BadgeList>
  );
};

export default FilterBadges;
