import { ActionError, defineAction } from "astro:actions";
import {
  ALTCHA_HMAC_KEY,
  API_ENDPOINT,
  API_URL,
  API_VERSION,
  API_X_API_KEY,
  TOOLS_ENDPOINT,
} from "astro:env/server";
import type { FilterData } from "@developer-overheid-nl/don-register-components";
import i18n from "@developer-overheid-nl/don-register-components/i18n";
import { createClient } from "@developer-overheid-nl/don-register-layouts/client";
import {
  getErrorMessage,
  parseHeaders,
  searchParamsToObject,
} from "@developer-overheid-nl/don-register-layouts/helpers";
import { verifySolution } from "altcha-lib";
import { deriveKey } from "altcha-lib/algorithms/pbkdf2";
import { z } from "astro/zod";
import {
  ApiPaths,
  type paths as apiPaths,
  type components,
} from "../types/api-schema";
import type { paths as toolPaths } from "../types/tools-schema";

const CLIENTS_RESOURCE: keyof toolPaths = `/${API_VERSION}/auth/clients`;
const APIS_RESOURCE = ApiPaths.listApis;
const FILTERS_RESOURCE = ApiPaths.listApiFilters;

const toolsClient = createClient<toolPaths>({
  baseUrl: `${API_URL}/${TOOLS_ENDPOINT}`,
});

const apiClient = createClient<apiPaths>({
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
      } = await apiClient.GET(APIS_RESOURCE, {
        headers: {
          "x-api-key": API_X_API_KEY,
        },
        params: {
          query:
            queryObject as unknown as apiPaths[typeof APIS_RESOURCE]["get"]["parameters"]["query"],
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
        data: data as unknown as components["schemas"]["ApiSummary"][],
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

      const { data, error } = await apiClient.GET(FILTERS_RESOURCE, {
        headers: {
          "x-api-key": API_X_API_KEY,
        },
        params: {
          query:
            queryObject as unknown as apiPaths[typeof FILTERS_RESOURCE]["get"]["parameters"]["query"],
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
  keyRequest: defineAction({
    accept: "form",
    input: z.object({
      email: z.email(t("actions.error-invalid-email")),
      altcha: z.string().min(1, t("actions.error-captcha-missing")),
    }),
    handler: async (input) => {
      // Decode the altcha challenge and solution from the input
      const { challenge, solution } = JSON.parse(atob(input.altcha));
      // Verify the altcha captcha solution
      const altchaValid = await verifySolution({
        challenge,
        solution,
        deriveKey,
        hmacSignatureSecret: ALTCHA_HMAC_KEY,
      });
      if (!altchaValid.verified) {
        throw new ActionError({
          code: "BAD_REQUEST",
          message: t("actions.error-captcha-invalid"),
        });
      }

      // Post the email to the backend to generate an API key
      const { data, error } = await toolsClient.POST(CLIENTS_RESOURCE, {
        body: {
          email: input.email,
        },
        headers: {
          "x-api-key": API_X_API_KEY,
        },
      });

      if (error) {
        throw new ActionError({
          code: "INTERNAL_SERVER_ERROR",
          // biome-ignore lint/suspicious/noExplicitAny: oas needs update
          message: `${t("actions.error-request-key")} — ${(error as any).detail || t("actions.error-unknown")}`,
          stack: JSON.stringify(error),
        });
      }

      return {
        key: data?.apiKey || "",
        email: input.email,
      };
    },
  }),
};
