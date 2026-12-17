/**
 * Hidden form fields with the sorting replaced by the current one, for a form that has to
 * keep the sorting after it changed client-side.
 */
export const withSortFields = (
  hiddenFields: [string, string][],
  { sortBy, sortOrder }: { sortBy?: string; sortOrder?: string },
): [string, string][] => {
  const fields = hiddenFields.filter(
    ([name]) => name !== "sortBy" && name !== "sortOrder",
  );

  if (sortBy) {
    fields.push(["sortBy", sortBy]);
  }
  if (sortOrder) {
    fields.push(["sortOrder", sortOrder]);
  }

  return fields;
};
