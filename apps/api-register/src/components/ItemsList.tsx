import { actions } from "astro:actions";
import { withState } from "@astrojs/react/actions";
import {
  AlignBox,
  ItemsList as BaseItemsList,
  CardAsLink,
  DataBadgeLink,
  HeadingGroup,
  Markdown,
  Paragraph,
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
import "../helpers/registerAppTranslations";
import {
  $items,
  $pagination,
  $routingObj,
  $selectedFilters,
  $sort,
} from "../store/apis";
import type { components } from "../types/api-schema";
import styles from "./ItemsList.module.css";
import { getFromDate, getStatus, getStatusColor } from "./lifecycleHelpers";

const { t } = i18n;

const getItems = withState(actions.getItems);

type Api = components["schemas"]["ApiSummary"];

/**
 * The APIs of the current filters, search term and sorting. They are refreshed
 * without a page reload when the filters or sorting change.
 */
export const ItemsList = () => {
  const routingObj = useStore($routingObj);
  const initialItems = useStore($items);
  const filters = useStore($selectedFilters);
  const sort = useStore($sort);

  // Keep the search term and sorting, which are not part of the filters
  const query = getFilterQuery({
    filters,
    searchTerm: routingObj?.query?.q,
    ...sort,
  }).toString();

  const { items, pagination, error, pending } = useItemsAction({
    action: getItems,
    items: initialItems,
    query,
  });

  // Keep the pagination links in line with the refreshed result set
  useEffect(() => {
    if (pagination) {
      // The path comes from the route (`/apis/pagina/n`)
      $pagination.set({
        headers: pagination,
        url: getLocationUrl(routingObj?.path?.pathname).href,
      });
    }
  }, [pagination, routingObj?.path?.pathname]);

  return (
    <BaseItemsList
      items={items}
      getKey={(item) => item.id ?? ""}
      pending={pending}
      error={error}
      errorMessage={getErrorMessage(error)}
      renderItem={(item: Api) => (
        <CardAsLink
          href={new URL(`../${item.id}`, routingObj?.url).toString()}
          linkLabel={t("components.view-details")}
          data-track-content
          data-content-name="Overview Page Card"
          suppressHydrationWarning
          heading={
            <HeadingGroup
              title={item.title || "🐒"}
              level={2}
              appearanceLevel={4}
              subTitle={
                <div className={styles.subtitle}>
                  <Paragraph
                    data-content-piece="Organisation Name"
                    suppressHydrationWarning
                    itemScope={true}
                    itemType="https://schema.org/Organization"
                    itemID={item.organisation?.uri}
                    className="moveAbove"
                  >
                    <span itemProp="name">
                      <DataBadgeLink
                        data-content-target="Organisation Badge"
                        suppressHydrationWarning
                        appearance="subtle"
                        className={styles.orgLink}
                        href={new URL(
                          `../?organisation=${item.organisation?.uri}`,
                          routingObj?.url,
                        ).toString()}
                      >
                        {item.organisation?.label}
                      </DataBadgeLink>
                    </span>
                  </Paragraph>
                </div>
              }
            />
          }
          description={
            <div className={clsx(styles.description, "utrecht-html")}>
              <Markdown
                text={item.summary ?? ""}
                openLinksInNewTab
                allowedElements={["p", "a", "ul", "ol", "li"]}
              />
            </div>
          }
          metadata={
            <AlignBox align="space-between">
              <PillBadge
                startValue={t("components.version", {
                  version: item.lifecycle.version,
                })}
                endValue={t(
                  `components.lifecycle-status-${getStatus(item.lifecycle)?.current || "active"}`,
                  { ...getFromDate(item.lifecycle) },
                )}
                type="color"
                color={getStatusColor(item.lifecycle)}
                data-status={JSON.stringify(getStatus(item.lifecycle))}
              />
              <PillBadge
                startValue="ADR Score"
                endValue={item.adrScore}
                type="percentage"
              />
            </AlignBox>
          }
        />
      )}
    />
  );
};
