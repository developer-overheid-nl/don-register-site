import { ResultsHeading as BaseResultsHeading } from "@developer-overheid-nl/don-register-components";
import { getFilterQuery } from "@developer-overheid-nl/don-register-layouts/helpers";
import { useStore } from "@nanostores/react";
import { EXPLICIT_FALSE } from "../helpers/explicitFalseFilters";
import "../helpers/registerAppTranslations";
import {
  $pagination,
  $routingObj,
  $selectedFilters,
  $sort,
} from "../store/repositories";

/**
 * Connects the generic `ResultsHeading` to the stores, so the filters, search term and
 * number of results follow a change of the filters or sorting without a page reload.
 */
const ResultsHeading = () => {
  const routingObj = useStore($routingObj);
  const filters = useStore($selectedFilters);
  const sort = useStore($sort);
  const pagination = useStore($pagination);
  const searchTerm = routingObj?.query?.q;

  return (
    <BaseResultsHeading
      filters={filters}
      searchTerm={searchTerm}
      totalCount={pagination?.headers.totalCount ?? 0}
      // Different from the other registers because of the explicit filters
      context={(filters?.size ?? 0) > 0 ? "filtered" : "all"}
      getHref={(options) =>
        new URL(
          `/repositories?${getFilterQuery({
            filters,
            searchTerm,
            ...sort,
            explicitFalseFilters: EXPLICIT_FALSE.keys,
            ...options,
          })}`,
          routingObj?.url,
        ).toString()
      }
    />
  );
};

export default ResultsHeading;
