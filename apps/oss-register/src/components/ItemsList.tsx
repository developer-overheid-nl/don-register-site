import { actions } from "astro:actions";
import { withState } from "@astrojs/react/actions";
import {
  Alert,
  AlignBox,
  CardAsLink,
  CardsList,
  CardsListItem,
  DataBadgeLink,
  HeadingGroup,
  Icon,
  Markdown,
  Overlay,
  Paragraph,
  PillBadge,
  ToolTip,
} from "@developer-overheid-nl/don-register-components";
import i18n from "@developer-overheid-nl/don-register-components/i18n";
import { useStore } from "@nanostores/react";
import clsx from "clsx";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { getErrorMessage } from "../helpers/getErrorMessage";
import "../helpers/registerAppTranslations";
import {
  $items,
  $pagination,
  $routingObj,
  $selectedFilters,
  $sort,
} from "../store/repositories";
import styles from "./ItemsList.module.css";
import RepoIcon from "./RepoIcon";

const { t } = i18n;

const FORK_TYPES = ["TECHNICAL_FORK", "GIT_FORK", "VARIANT_FORK", "MIRROR"];

export const ItemsList = () => {
  const routingObj = useStore($routingObj);
  const items = useStore($items);
  const selectedFilters = useStore($selectedFilters);
  const sort = useStore($sort);
  const isFirstRender = useRef(true);

  const [{ data: responseData, error }, action, pending] = useActionState(
    withState(actions.getItems),
    {
      data: { data: items ?? [], pagination: undefined },
      error: undefined,
    },
  );

  const data = responseData?.data ?? items ?? [];

  // Keep the pagination links in line with the refreshed result set
  const newPagination = responseData?.pagination;
  useEffect(() => {
    if (newPagination) {
      // The path comes from the route (`/repositories/pagina/n`), because the browser
      // location can be the unrewritten `/repositories`, which breaks relative page links.
      const url = new URL(
        routingObj?.path?.pathname ?? window.location.pathname,
        window.location.origin,
      );
      // The query comes from the browser location, which `pushLocation` keeps up to date
      url.search = window.location.search;

      $pagination.set({ headers: newPagination, url: url.href });
    }
  }, [newPagination]);

  const handleUpdate = () => {
    startTransition(() => {
      const formData = new FormData();
      // Keys/values may be `[value, label]` tuples when built withLabels
      for (const [key, values] of selectedFilters?.entries?.() ?? []) {
        const name = Array.isArray(key) ? key[0] : key;
        for (const value of values) {
          formData.append(name, Array.isArray(value) ? value[0] : value);
        }
      }

      // Keep the search term and sorting, which are not part of the filters
      const searchTerm = routingObj?.query?.q;
      if (searchTerm !== undefined) {
        formData.append("q", searchTerm);
      }
      if (sort?.sortBy) {
        formData.append("sortBy", sort.sortBy);
      }
      if (sort?.sortOrder) {
        formData.append("sortOrder", sort.sortOrder);
      }

      action(formData);
    });
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    handleUpdate();
  }, [selectedFilters, sort]);

  return (
    <div className={styles.itemsList}>
      {error && (
        <Alert type="error">
          {getErrorMessage(error) || t("components.fuzz-error")}
        </Alert>
      )}

      <Overlay active={pending} />

      {data && data.length > 0 ? (
        <CardsList>
          {data.map((item, index, array) => (
            <CardsListItem index={index} setsize={array.length} key={item.id}>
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
            </CardsListItem>
          ))}
        </CardsList>
      ) : !error ? (
        <Alert type="warning">{t("components.no-items-found")}</Alert>
      ) : null}
    </div>
  );
};
