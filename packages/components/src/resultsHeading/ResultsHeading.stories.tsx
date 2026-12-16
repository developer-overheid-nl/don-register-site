import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import type { SelectedFiltersMap, SelectedValue } from "../facetFilters/types";
import ResultsHeading from "./ResultsHeading";

const filters: SelectedFiltersMap = new Map<
  string | [string, string],
  Array<SelectedValue>
>([
  [
    ["organisation", "Organisatie"],
    [
      ["kadaster", "Kadaster"],
      ["geonovum", "Geonovum"],
    ],
  ],
  [["lifecycle", "Levensfase"], [["active", "Actief"]]],
]);

/**
 * ResultsHeading toont de kop boven de resultaten van een overzicht, met de
 * geselecteerde filters en zoekterm als badges en het aantal resultaten. Elke
 * badge is een gewone link die zichzelf verwijdert (via `getHref`), dus het
 * werkt ook zonder JavaScript. Een app kan `filters`, `searchTerm` en
 * `totalCount` uit een store halen om de kop zonder paginaverversing bij te
 * werken. De vulling van de tekst komt uit `components.items` van de app.
 */
const meta = {
  title: "Components/ResultsHeading",
  component: ResultsHeading,
  tags: ["autodocs", "custom"],
  args: {
    filters: new Map(),
    totalCount: 42,
    context: "all",
    getHref: ({ withoutFilter, withoutSearchTerm, withoutFilters }) =>
      `/apis?remove=${withoutFilter?.join(":") ?? ""}${withoutSearchTerm ? "q" : ""}${withoutFilters ? "all" : ""}`,
  },
} satisfies Meta<typeof ResultsHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Zonder filters",
};

export const WithFilters: Story = {
  name: "Met filters",
  args: {
    filters,
    totalCount: 7,
    context: "filtered",
  },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector(
        'a[href="/apis?remove=organisation:kadaster"]',
      ),
    ).toBeInTheDocument();
    await expect(
      canvasElement.querySelector('a[href="/apis?remove=all"]'),
    ).toBeInTheDocument();
  },
};

/**
 * Een geselecteerde waarde zonder resultaten (`count` is 0) wordt doorgestreept.
 * Voor schermlezers staat er "(geen resultaten)" achter.
 */
export const WithoutItemsForFilter: Story = {
  name: "Filter zonder resultaten",
  args: {
    filters: new Map<string | [string, string], Array<SelectedValue>>([
      [
        ["organisation", "Organisatie"],
        [
          ["kadaster", "Kadaster", 3],
          ["geonovum", "Geonovum", 0],
        ],
      ],
    ]),
    totalCount: 0,
    context: "filtered",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Geonovum")).toHaveStyle(
      "text-decoration-line: line-through",
    );
    await expect(canvas.getByText("Kadaster")).not.toHaveStyle(
      "text-decoration-line: line-through",
    );
    await expect(canvas.getByText("(geen resultaten)")).toBeInTheDocument();
  },
};

/** Een lege zoekterm (`q=`) telt als geen zoekterm: er wordt geen lege badge getoond. */
export const WithEmptySearchTerm: Story = {
  name: "Met lege zoekterm",
  args: {
    filters,
    searchTerm: "",
    totalCount: 7,
    context: "filtered",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Kadaster")).toBeVisible();
    await expect(canvas.queryByText(/zoekterm/i)).not.toBeInTheDocument();
  },
};

export const WithSearchTerm: Story = {
  name: "Met zoekterm",
  args: {
    searchTerm: "adressen",
    totalCount: 3,
    context: "filtered",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("adressen")).toBeVisible();
  },
};
