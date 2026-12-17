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
  decorators: [
    (Story, context) => (
      <DocumentClasses iconSet={context.globals.iconSet}>
        {/*
          The Base layout sets `html.js`; the component styles match any `.js` ancestor. Here each story gets its
          own `.js` wrapper (not `html`, shared by all stories on a docs page), so `parameters: { noJs: true }`
          shows the no-JS fallbacks for that story only.
        */}
        <div
          className={[
            "storybook-story",
            context.parameters.layout === "narrow" && "storybook-story--narrow",
            !context.parameters.noJs && "js",
          ]
            .filter(Boolean)
            .join(" ")}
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
