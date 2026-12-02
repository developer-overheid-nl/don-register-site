import donSprite from "../proprietary-don/icons/ro/svg/sprite.svg?raw";
import tablerSprite from "../proprietary-example/icons/tabler/svg/sprite.svg?raw";

export type IconSet = "don" | "tabler";

export const iconSetLabels: Record<IconSet, string> = {
  don: "DON (Rijksoverheid)",
  tabler: "Tabler (voorbeeld)",
};

const sprites: Record<IconSet, string> = {
  don: donSprite,
  tabler: tablerSprite,
};

/**
 * Storybook-only sprite renderer. Both sprites use the same `#icon-*` ids,
 * so only the selected one is rendered at a time.
 */
export default function IconSprite({ iconSet }: { iconSet?: IconSet }) {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: sprites[iconSet ?? "don"] }}
      className="hidden"
      hidden
    />
  );
}
