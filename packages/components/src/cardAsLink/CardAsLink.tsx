import {
  CardAsLink as RHCCardAsLink,
  type CardAsLinkProps as RHCCardAsLinkProps,
} from "@rijkshuisstijl-community/card-as-link-react/no-side-effects";
import clsx from "clsx";
import type { HTMLAttributes } from "react";
import styles from "./styles.module.css";

/**
 * Extra HTML attributes (e.g. `data-*`, `suppressHydrationWarning`) are
 * forwarded to the root element.
 */
export interface CardAsLinksProps
  extends RHCCardAsLinkProps,
    Omit<HTMLAttributes<HTMLDivElement>, keyof RHCCardAsLinkProps> {}

const CardAsLink = (props: CardAsLinksProps) => {
  const { className, ...restProps } = props;

  return (
    <RHCCardAsLink
      className={clsx(className, styles.cardAsLink)}
      {...restProps}
    />
  );
};

export default CardAsLink;
