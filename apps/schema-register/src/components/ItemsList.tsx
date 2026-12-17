import { actions } from "astro:actions";
import { withState } from "@astrojs/react/actions";
import {
  AlignBox,
  ItemsList as BaseItemsList,
  CardAsLink,
  HeadingGroup,
  Markdown,
  PillBadge,
  useItemsAction,
} from "@developer-overheid-nl/don-register-components";
import i18n from "@developer-overheid-nl/don-register-components/i18n";
import {
  getErrorMessage,
  getFilterQuery,
  getLocationUrl,
} from "@developer-overheid-nl/don-register-layouts/helpers";
import { useStore } from "@nanostores/react";
import clsx from "clsx";
import { useEffect } from "react";
import { createSchemaCardPresentation } from "../helpers/schemaPresentation";
import "../helpers/registerAppTranslations";
import {
  $items,
  $pagination,
  $routingObj,
  $selectedFilters,
} from "../store/schemas";
import type { components } from "../types/api-schema";
import styles from "./ItemsList.module.css";

const { t } = i18n;

const getItems = withState(actions.getItems);

type Schema = components["schemas"]["SchemaSummary"];

/**
 * The schemas of the current filters and search term. They are refreshed
 * without a page reload when the filters change.
 */
export const ItemsList = () => {
  const routingObj = useStore($routingObj);
  const initialItems = useStore($items);
  const filters = useStore($selectedFilters);

  // Keep the search term, which is not part of the filters
  const query = getFilterQuery({
    filters,
    searchTerm: routingObj?.query?.q,
  }).toString();

  const { items, pagination, error, pending } = useItemsAction({
    action: getItems,
    items: initialItems,
    query,
  });

  // Keep the pagination links in line with the refreshed result set
  useEffect(() => {
    if (pagination) {
      // The path comes from the route (`/schemas/pagina/n`)
      $pagination.set({
        headers: pagination,
        url: getLocationUrl(routingObj?.path?.pathname).href,
      });
    }
  }, [pagination, routingObj?.path?.pathname]);

  return (
    <BaseItemsList
      items={items}
      getKey={(item) => item.id}
      pending={pending}
      error={error}
      errorMessage={getErrorMessage(error)}
      renderItem={(item: Schema) => {
        const cardPresentation = createSchemaCardPresentation(item);

        return (
          <CardAsLink
            href={new URL(`../${item.id}`, routingObj?.url).toString()}
            linkLabel={t("components.view-details")}
            data-track-content
            data-content-name="Overview Page Card"
            suppressHydrationWarning
            heading={
              <HeadingGroup
                title={item.title || item.id}
                level={2}
                appearanceLevel={4}
              />
            }
            description={
              <div className={clsx(styles.description, "utrecht-html")}>
                <Markdown
                  text={item.description}
                  openLinksInNewTab
                  allowedElements={["p", "a", "ul", "ol", "li"]}
                />
              </div>
            }
            metadata={
              <AlignBox align="space-between">
                <span className={styles.badges}>
                  {cardPresentation.badges.map((badge) => (
                    <PillBadge
                      key={badge.label}
                      startValue={badge.label}
                      endValue={badge.value}
                      type="color"
                      color={badge.color}
                    />
                  ))}
                </span>
                {cardPresentation.health && (
                  <PillBadge
                    startValue={cardPresentation.health.label}
                    endValue={cardPresentation.health.value}
                    type="percentage"
                  />
                )}
              </AlignBox>
            }
          />
        );
      }}
    />
  );
};
