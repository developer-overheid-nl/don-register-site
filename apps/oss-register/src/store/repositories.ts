import type { SelectedFiltersMap } from "@developer-overheid-nl/don-register-components";
import type {
  paginationHeaders,
  RoutingObject,
} from "@developer-overheid-nl/don-register-layouts/helpers";
import { shared } from "@it-astro:request-nanostores";
import { atom, map } from "nanostores";
import type { components } from "../types/api-schema";

export const $routingObj = shared("routingObj", map<RoutingObject>());

export const $items = shared(
  "items",
  atom<components["schemas"]["RepositorySummary"][] | null | undefined>(),
);

export const $selectedFilters = shared(
  "selectedFilters",
  map<SelectedFiltersMap>(),
);

export interface SortState {
  sortBy?: string;
  sortOrder?: string;
}

export const $sort = shared("sort", map<SortState>());

export interface PaginationState {
  headers: paginationHeaders;
  /** URL the page links are built from, as string so it can be shared with the client. */
  url: string;
}

export const $pagination = shared(
  "pagination",
  atom<PaginationState | null>(null),
);
