import type { IconProps } from "@rijkshuisstijl-community/icon-react/no-side-effects";
import {
  NavBar,
  NavBarEnd,
  NavBarLink,
  NavBarStart,
  NavBarItem as RHCNavBarItem,
} from "@rijkshuisstijl-community/navigation-bar-react/no-side-effects";
import type { ReactElement } from "react";
import Icon from "../iconsSprite/Icon";
import styles from "./styles.module.css";

export interface NavBarItem {
  id: string;
  label: string;
  href: string;
  current?: boolean;
  icon?: string | ReactElement<IconProps>;
}

/** A {@link NavBarItem} with its `icon` key converted to an icon element. */
export type ProcessedNavBarItem = Omit<NavBarItem, "icon"> & {
  icon?: ReactElement<IconProps>;
};

export interface TopNavigationProps {
  items: Array<NavBarItem>;
  endItems?: Array<NavBarItem>;
}

const processIcon = (
  icon: NavBarItem["icon"],
): ReactElement<IconProps> | undefined => {
  if (typeof icon === "string") {
    switch (icon) {
      case "_add":
        return <Icon name="plus-cirkel-inline" />;
      case "_external":
        return (
          <Icon name="externe-link-inline" aria-label={`Externe link naar`} />
        );
    }
  } else {
    return icon;
  }
};

export const processNavBarItems = (
  items: Array<NavBarItem>,
): ProcessedNavBarItem[] => {
  return items.map((item) => ({ ...item, icon: processIcon(item.icon) }));
};

const renderItems = (items: Array<NavBarItem>) =>
  processNavBarItems(items).map(({ id, label, href, current, icon }, index) => {
    // The external link icon follows the label, other icons come before it
    const isExternal = items[index]?.icon === "_external";

    return (
      <RHCNavBarItem key={id}>
        <NavBarLink
          href={href}
          current={current}
          icon={isExternal ? undefined : icon}
          iconEnd={isExternal ? icon : undefined}
        >
          {label}
        </NavBarLink>
      </RHCNavBarItem>
    );
  });

export default function TopNavigation({ items, endItems }: TopNavigationProps) {
  return (
    <div className={styles.container}>
      <NavBar className={styles.navbar}>
        <NavBarStart>{renderItems(items)}</NavBarStart>
        {endItems && <NavBarEnd>{renderItems(endItems)}</NavBarEnd>}
      </NavBar>
    </div>
  );
}
