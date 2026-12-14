import { actions } from "astro:actions";
import { withState } from "@astrojs/react/actions";
import {
  AlignBox,
  ItemsList as BaseItemsList,
  CardAsLink,
  DataBadgeLink,
  HeadingGroup,
  Icon,
  Markdown,
  Paragraph,
  PillBadge,
  ToolTip,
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
} from "../store/repositories";
import type { components } from "../types/api-schema";
import styles from "./ItemsList.module.css";
import RepoIcon from "./RepoIcon";

const { t } = i18n;

const FORK_TYPES = ["TECHNICAL_FORK", "GIT_FORK", "VARIANT_FORK", "MIRROR"];

const getItems = withState(actions.getItems);

type Repository = components["schemas"]["RepositorySummary"];

/**
 * The repositories of the current filters, search term and sorting. They are refreshed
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
      // The path comes from the route (`/repositories/pagina/n`)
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
      renderItem={(item: Repository) => (
        <CardAsLink
          href={new URL(`../${item.id}`, routingObj?.url).toString()}
          linkLabel={t("components.view-details")}
          data-track-content
          data-content-name="Overview Page Card"
          suppressHydrationWarning
          heading={
            <HeadingGroup
              title={item.name || "🗄️"}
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
                  <div className={styles.headerMeta}>
                    <RepoIcon
                      url={item.url || ""}
                      name={item.name}
                      className="moveAbove"
                    />
                    {FORK_TYPES.includes(item.forkType ?? "") && (
                      <ToolTip
                        id={`fork-${item.id}`}
                        text={t("components.is-fork", {
                          context: item.forkType,
                        })}
                      >
                        <button
                          type="button"
                          className={styles.forkedButton}
                          command="toggle-popover"
                          commandfor={`fork-${item.id}`}
                          aria-label={t("components.is-fork")}
                        >
                          <Icon
                            name={
                              item.forkType === "VARIANT_FORK"
                                ? "variant-fork-inline"
                                : // @ts-expect-error "MIRROR" is not in RepositoryForkType in the API schema (yet)
                                  item.forkType === "MIRROR"
                                  ? "mirror-fork-inline"
                                  : "git-fork-inline"
                            }
                            className={clsx(styles.forked, "moveAbove")}
                          />
                        </button>
                      </ToolTip>
                    )}
                    {item.archived && (
                      <ToolTip
                        id={`archived-${item.id}`}
                        text={t("components.is-archived")}
                      >
                        <button
                          type="button"
                          className={styles.archivedButton}
                          command="toggle-popover"
                          commandfor={`archived-${item.id}`}
                          aria-label={t("components.is-archived")}
                        >
                          <Icon
                            name="lade-archiefkast"
                            className={clsx(styles.archived, "moveAbove")}
                          />
                        </button>
                      </ToolTip>
                    )}
                  </div>
                </div>
              }
            />
          }
          description={
            <div className={clsx(styles.description, "utrecht-html")}>
              <Markdown
                text={item.shortDescription}
                openLinksInNewTab
                allowedElements={["p", "a", "ul", "ol", "li"]}
              />
            </div>
          }
          metadata={
            <AlignBox align="space-between">
              <PillBadge
                startValue="publiccode.yml"
                endValue={item.publicCodeUrl ? "✔" : "NA"}
                type="color"
                color={item.publicCodeUrl ? "mintgroen" : "grijs"}
              />
              {item.scanSummary?.status !== "failed" ? (
                <PillBadge
                  startValue={t("components.score")}
                  endValue={item.scanSummary?.repoScorePercentage}
                  type="percentage"
                />
              ) : null}
              <span>
                {t("components.last-activity-at")}:{" "}
                {new Date(item.lastActivityAt || "").toLocaleDateString(
                  "nl-NL",
                )}
              </span>
            </AlignBox>
          }
        />
      )}
    />
  );
};
