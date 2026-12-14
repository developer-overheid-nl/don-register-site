import type { ReactNode } from "react";
import { I18nextProvider, useTranslation } from "react-i18next";
import Alert from "../alert/Alert";
import CardsList, { CardsListItem } from "../cardsList/CardsList";
import i18n from "../i18n";
import Overlay from "../overlay/Overlay";
import styles from "./styles.module.css";

export interface ItemsListProps<TItem> {
  items: TItem[] | null | undefined;
  /** Key of an item, unique in the list */
  getKey: (item: TItem) => string;
  /** Card of an item, e.g. a `CardAsLink` */
  renderItem: (item: TItem) => ReactNode;
  /** Shows an overlay while the items are refreshed */
  pending?: boolean;
  /** An error from fetching the items, shown as an alert */
  error?: unknown;
  /** Message of the error; the generic error text when empty */
  errorMessage?: string;
}

/**
 * List of cards with the states around it: refreshing, an error, and no items.
 */
const ItemsList = <TItem,>({
  items,
  getKey,
  renderItem,
  pending = false,
  error,
  errorMessage,
}: ItemsListProps<TItem>) => {
  const { t } = useTranslation();

  return (
    <div className={styles.itemsList}>
      {error ? (
        <Alert type="error">{errorMessage || t("components.fuzz-error")}</Alert>
      ) : null}

      <Overlay active={pending} />

      {items && items.length > 0 ? (
        <CardsList>
          {items.map((item, index, array) => (
            <CardsListItem
              index={index}
              setsize={array.length}
              key={getKey(item)}
            >
              {renderItem(item)}
            </CardsListItem>
          ))}
        </CardsList>
      ) : !error ? (
        <Alert type="warning">{t("components.no-items-found")}</Alert>
      ) : null}
    </div>
  );
};

const TranslatedItemsList = <TItem,>(props: ItemsListProps<TItem>) => (
  <I18nextProvider i18n={i18n}>
    <ItemsList {...props} />
  </I18nextProvider>
);

export default TranslatedItemsList;
