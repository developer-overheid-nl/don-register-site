import { startTransition, useActionState, useEffect, useRef } from "react";
import type { ActionState } from "../actionState";

/** State of the items action: the response, or an error when the items could not be refreshed. */
export type ItemsActionState<TItem, TPagination> = ActionState<{
  data: TItem[];
  pagination: TPagination | undefined;
}>;

export interface UseItemsActionOptions<TItem, TPagination> {
  /** Fetches the items for the query, e.g. an Astro action wrapped with `withState` */
  action: (
    state: ItemsActionState<TItem, TPagination>,
    formData: FormData,
  ) =>
    | ItemsActionState<TItem, TPagination>
    | Promise<ItemsActionState<TItem, TPagination>>;
  /** The items as rendered by the server */
  items: TItem[] | null | undefined;
  /** Query string of the current filters, search term and sorting; the items refresh when it changes */
  query: string;
}

/**
 * Keeps the items in line with a query: the server-rendered items at first, refreshed with
 * `action` each time the query changes.
 */
export const useItemsAction = <TItem, TPagination>({
  action,
  items,
  query,
}: UseItemsActionOptions<TItem, TPagination>) => {
  const isFirstRender = useRef(true);
  const [{ data: response, error }, run, pending] = useActionState(action, {
    data: { data: items ?? [], pagination: undefined },
    error: undefined,
  });

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const formData = new FormData();
    for (const [name, value] of new URLSearchParams(query)) {
      formData.append(name, value);
    }

    startTransition(() => run(formData));
  }, [query, run]);

  return {
    items: response?.data ?? items ?? [],
    /** Pagination of the refreshed items; `undefined` as long as they are not refreshed */
    pagination: response?.pagination,
    error,
    pending,
  };
};
