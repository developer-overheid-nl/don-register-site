import { ActionError, defineAction } from "astro:actions";
import {
  API_ENDPOINT,
  API_URL,
  API_VERSION,
  API_X_API_KEY,
} from "astro:env/server";
import type { FilterData } from "@developer-overheid-nl/don-register-components";
import i18n from "@developer-overheid-nl/don-register-components/i18n";
import { createClient } from "@developer-overheid-nl/don-register-layouts/client";
import {
  getErrorMessage,
  parseHeaders,
  searchParamsToObject,
} from "@developer-overheid-nl/don-register-layouts/helpers";
import { z } from "astro/zod";
import { ApiPaths, type components, type paths } from "../types/api-schema";

const APIS_RESOURCE = ApiPaths.listRepositories;
const FILTERS_RESOURCE = ApiPaths.listRepositoryFilters;

const client = createClient<paths>({
  baseUrl: `${API_URL}/${API_ENDPOINT}/${API_VERSION}`,
});

const { t } = i18n;

export const server = {
  getItems: defineAction({
    accept: "form", // "json"
    input: z.any(),
    handler: async (input, _ctx) => {
      const queryObject = searchParamsToObject(new URLSearchParams(input));

      delete queryObject._astroActionState; // Remove internal action state param if present

      const {
        data,
        error,
        response: { status, statusText, headers },
      } = await client.GET(APIS_RESOURCE, {
        headers: {
          "x-api-key": API_X_API_KEY,
        },
        params: {
          query:
            queryObject as unknown as paths[typeof FILTERS_RESOURCE]["get"]["parameters"]["query"],
        },
      });

      if (error) {
        throw new ActionError({
          code: "INTERNAL_SERVER_ERROR",
          message: `${t("actions.error-server")} — ${getErrorMessage(error) || `${status}: ${statusText}` || t("actions.error-unknown")}`,
          stack: JSON.stringify(error),
        });
      }

      const paginationObj = parseHeaders(headers);

      return {
        data: data as unknown as components["schemas"]["RepositorySummary"][],
        pagination: paginationObj as typeof paginationObj | undefined,
      };
    },
  }),
  getFilters: defineAction({
    accept: "form", // "json"
    input: z.any(),
    handler: async (input, _ctx) => {
      const queryObject = searchParamsToObject(new URLSearchParams(input));

      delete queryObject._astroActionState; // Remove internal action state param if present

      const { data, error } = await client.GET(FILTERS_RESOURCE, {
        headers: {
          "x-api-key": API_X_API_KEY,
        },
        params: {
          query:
            queryObject as unknown as paths[typeof FILTERS_RESOURCE]["get"]["parameters"]["query"],
        },
      });

      if (error) {
        throw new ActionError({
          code: "INTERNAL_SERVER_ERROR",
          message: `${t("actions.error-server")} — ${getErrorMessage(error) || t("actions.error-unknown")}`,
          stack: JSON.stringify(error),
        });
      }

      return data as unknown as FilterData[];
    },
  }),
};
