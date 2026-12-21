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

const SCHEMAS_RESOURCE = ApiPaths.listSchemas;
const FILTERS_RESOURCE = ApiPaths.listSchemaFilters;

const client = createClient<paths>({
  baseUrl: `${API_URL}/${API_ENDPOINT}/${API_VERSION}`,
});

const { t } = i18n;

export const server = {
  getItems: defineAction({
    accept: "form",
    input: z.any(),
    handler: async (input) => {
      const queryObject = searchParamsToObject(new URLSearchParams(input));

      delete queryObject._astroActionState;

      const {
        data,
        error,
        response: { status, statusText, headers },
      } = await client.GET(SCHEMAS_RESOURCE, {
        headers: {
          "x-api-key": API_X_API_KEY,
        },
        params: {
          query:
            queryObject as unknown as paths[typeof SCHEMAS_RESOURCE]["get"]["parameters"]["query"],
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
        data: data as unknown as components["schemas"]["SchemaSummary"][],
        pagination: paginationObj as typeof paginationObj | undefined,
      };
    },
  }),
  getFilters: defineAction({
    accept: "form",
    input: z.any(),
    handler: async (input) => {
      const queryObject = searchParamsToObject(new URLSearchParams(input));

      delete queryObject._astroActionState;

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
