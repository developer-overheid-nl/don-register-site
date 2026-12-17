import "react";

declare module "react" {
  /**
   * Invoker Commands API (`command` / `commandfor`), not yet part of @types/react.
   * @see https://developer.mozilla.org/en-US/docs/Web/API/Invoker_Commands_API
   */
  interface ButtonHTMLAttributes<T> {
    commandfor?: string;
    command?:
      | "show-modal"
      | "close"
      | "request-close"
      | "show-popover"
      | "hide-popover"
      | "toggle-popover"
      | `--${string}`;
  }
}
