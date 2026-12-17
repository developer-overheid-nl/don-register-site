import type { ExplicitFalseConfig } from "@developer-overheid-nl/don-register-layouts/helpers";

/* TODO: this should come from the filters API; see issue: ... */
export const EXPLICIT_FALSE: ExplicitFalseConfig = {
  keys: ["publiccode"],
  negateLabels: ["Heeft geen publiccode.yml"],
};
