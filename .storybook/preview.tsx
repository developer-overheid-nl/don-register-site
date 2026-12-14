import type { Preview } from "@storybook/react-vite";
import { type PropsWithChildren, useEffect } from "react";
import "@developer-overheid-nl/proprietary/fonts";
import "@rijkshuisstijl-community/design-tokens/dist/groen/root.css";
import "@utrecht/component-library-css/dist/index.css";
import "@utrecht/component-library-css/dist/html.css";
import "@rijkshuisstijl-community/components-css/dist/index.css";
// Old footer design (1.x), loaded after components-css so it wins over the new footer styles in there.
import "@rijkshuisstijl-community/footer-css/dist/index.css";
import "../packages/layouts/src/styles/reset.css";
import "../packages/layouts/src/styles/override.css";
import "../packages/layouts/src/styles/helpers.css";
import "./preview.css";
import IconSprite, { type IconSet, iconSetLabels } from "./IconSprite";

const DocumentClasses = ({
  children,
  iconSet,
}: PropsWithChildren<{ iconSet?: IconSet }>) => {
  useEffect(() => {
    document.body.classList.add("utrecht-document", "don-document");

    return () => {
      document.body.classList.remove("utrecht-document", "don-document");
    };
  }, []);

  return (
    <>
      <IconSprite iconSet={iconSet} />
      {children}
    </>
  );
};

const preview: Preview = {
  initialGlobals: { iconSet: "don" },
  globalTypes: {
    iconSet: {
      description: "Iconenset",
      toolbar: {
        title: "Iconenset",
        icon: "photo",
        dynamicTitle: true,
        items: (Object.keys(iconSetLabels) as IconSet[]).map((value) => ({
          value,
          title: iconSetLabels[value],
        })),
      },
    },
  },
  // `html.js` is set by the Base layout. Set it here before the story renders (and before its play function runs),
  // so a story with `parameters: { noJs: true }` shows the no-JS fallbacks and all others the JavaScript look.
  beforeEach: ({ parameters }) => {
    document.documentElement.classList.toggle("js", !parameters.noJs);
  },
  decorators: [
    (Story, context) => (
      <DocumentClasses iconSet={context.globals.iconSet}>
        <div
          className={
            context.parameters.layout === "narrow"
              ? "storybook-story storybook-story--narrow"
              : "storybook-story"
          }
        >
          <Story />
        </div>
      </DocumentClasses>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "fullscreen",
    options: {
      storySort: {
        order: ["Introduction", "Components"],
      },
    },
  },
};

export default preview;
