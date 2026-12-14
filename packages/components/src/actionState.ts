/**
 * State of an Astro action wrapped with `withState`: the data, or an error when the action failed.
 */
export type ActionState<TData> =
  | { data: TData; error: undefined }
  // biome-ignore lint/suspicious/noExplicitAny: the error is an `ActionError` with the input errors of the action
  | { data: undefined; error: any };
