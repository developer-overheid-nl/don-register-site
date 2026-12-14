/**
 * Message of an error from an API response or an action, which can have `message`, `error_msg` or `detail`.
 * Returns `undefined` when there is none, so a fallback text can be used.
 */
export const getErrorMessage = (error: unknown): string | undefined => {
  if (typeof error !== "object" || error === null) {
    return undefined;
  }

  const { message, error_msg, detail } = error as {
    message?: unknown;
    error_msg?: unknown;
    detail?: unknown;
  };

  for (const value of [message, error_msg, detail]) {
    if (typeof value === "string" && value !== "") {
      return value;
    }
  }

  return undefined;
};
