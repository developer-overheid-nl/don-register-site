import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import CardAsLink from "../cardAsLink/CardAsLink";
import HeadingGroup from "../headingGroup/HeadingGroup";
import Markdown from "../markdown/Markdown";
import ItemsList from "./ItemsList";

interface Item {
  id: string;
  title: string;
  summary: string;
}

const items: Item[] = [
  {
    id: "bag",
    title: "Basisregistratie Adressen en Gebouwen API",
    summary: "Adressen en gebouwen uit de BAG, beheerd door het **Kadaster**.",
  },
  {
    id: "brk",
    title: "Basisregistratie Kadaster API",
    summary: "Kadastrale percelen en rechten, beheerd door het **Kadaster**.",
  },
  {
    id: "dso",
    title: "Digitaal Stelsel Omgevingswet API",
    summary: "Toepasbare regels en plannen, beheerd door **Geonovum**.",
  },
];

/**
 * ItemsList toont de kaarten van een overzicht, met de toestanden eromheen:
 * verversen (overlay), een foutmelding en geen resultaten. De kaart zelf is
 * app-specifiek en wordt via `renderItem` aangeleverd. Met de hook
 * `useItemsAction` kan een app de items verversen bij een andere query, zonder
 * de pagina te herladen.
 */
const meta = {
  title: "Components/ItemsList",
  component: ItemsList<Item>,
  tags: ["autodocs", "custom"],
  args: {
    items,
    getKey: (item) => item.id,
    renderItem: (item) => (
      <CardAsLink
        href={`/apis/${item.id}`}
        linkLabel="Bekijk details"
        heading={
          <HeadingGroup title={item.title} level={2} appearanceLevel={4} />
        }
        description={<Markdown text={item.summary} />}
      />
    ),
  },
} satisfies Meta<typeof ItemsList<Item>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
  },
};

export const Pending: Story = {
  name: "Verversen",
  args: { pending: true },
};

export const NoItems: Story = {
  name: "Geen resultaten",
  args: { items: [] },
};

export const WithError: Story = {
  name: "Foutmelding",
  args: {
    items: [],
    error: new Error("Unauthorized"),
    errorMessage: "Serverfout. Probeer het later opnieuw. — 401: Unauthorized",
  },
};
