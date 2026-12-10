import {
  SortForm as BaseSortForm,
  type SortFormProps,
  type SortOption,
} from "@developer-overheid-nl/don-register-components";
import { useStore } from "@nanostores/react";
import { pushLocation } from "../helpers/pushLocation";
import { $sort } from "../store/repositories";

/**
 * Connects the generic `SortForm` to the `$sort` store, so `ItemsList` reacts to
 * a changed sorting without a page reload.
 */
const SortForm = (props: Omit<SortFormProps, "onSortChange">) => {
  const { sortBy, sortOrder } = useStore($sort);

  const handleSortChange = ({ sortBy, sortOrder }: SortOption) => {
    $sort.set({ sortBy, sortOrder });

    pushLocation((searchParams) => {
      searchParams.set("sortBy", sortBy);
      searchParams.set("sortOrder", sortOrder);
    });
  };

  return (
    <BaseSortForm
      {...props}
      sortBy={sortBy ?? props.sortBy}
      sortOrder={sortOrder ?? props.sortOrder}
      onSortChange={handleSortChange}
    />
  );
};

export default SortForm;
