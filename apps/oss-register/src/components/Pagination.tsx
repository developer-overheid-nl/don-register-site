import { Pagination as BasePagination } from "@developer-overheid-nl/don-register-components";
import { getPagination } from "@developer-overheid-nl/don-register-layouts/helpers";
import { useStore } from "@nanostores/react";
import { $pagination } from "../store/repositories";

/** Number of page links shown on either side of the current page. */
const AFFIXED_LINKS = 2;

/**
 * Connects the generic `Pagination` to the `$pagination` store, so the page links
 * follow the current result set after filters or sorting change client-side.
 */
const Pagination = () => {
  const state = useStore($pagination);

  if (!state) {
    return null;
  }

  return (
    <BasePagination
      {...getPagination(state.headers, new URL(state.url), AFFIXED_LINKS)}
    />
  );
};

export default Pagination;
