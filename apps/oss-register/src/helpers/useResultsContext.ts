import { useStore } from "@nanostores/react";
import { $selectedFilters } from "../store/repositories";

/** i18n context for the result texts: `filtered` when filters are selected, otherwise `all`. */
export const useResultsContext = () => {
  const selectedFilters = useStore($selectedFilters);

  return (selectedFilters?.size ?? 0) > 0 ? "filtered" : "all";
};
