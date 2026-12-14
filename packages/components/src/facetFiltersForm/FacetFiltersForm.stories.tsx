import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor } from "storybook/test";
import type { FilterData } from "../facetFilters/FacetFilters";
import FacetFiltersForm from "./FacetFiltersForm";

const filters = [
  {
    key: "organisation",
    label: "Organisatie",
    type: "multi-select",
    options: [
      { value: "kadaster", label: "Kadaster", count: 12, selected: false },
      { value: "geonovum", label: "Geonovum", count: 8, selected: false },
      { value: "logius", label: "Logius", count: 5, selected: false },
    ],
  },
] as unknown as FilterData[];

/**
 * FacetFiltersForm is het filterformulier van een overzicht. Zonder
 * `getFilters` en `onApply` is het een gewoon GET-formulier dat met de knop
 * wordt verstuurd, dus het werkt ook zonder JavaScript. Met `getFilters`
 * worden de aantallen van de filters ververst na elke wijziging, en met
 * `onApply` worden de filters na een korte pauze automatisch toegepast, zonder
 * dat het formulier wordt verstuurd. Zo kan een app een store en de locatie
 * bijwerken zonder paginaverversing. Andere parameters, zoals zoekterm en
 * sortering, gaan mee als verborgen velden (`hiddenFields`).
 */
const meta = {
  title: "Components/FacetFiltersForm",
  component: FacetFiltersForm,
  tags: ["autodocs", "custom"],
  args: {
    filters,
    action: "/apis",
    method: "GET",
    labels: {
      filtersTitle: "Filters",
      filterButtonLabel: "Filter",
    },
    hiddenFields: [
      ["q", "adressen"],
      ["sortBy", "title"],
    ],
  },
} satisfies Meta<typeof FacetFiltersForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Gewoon formulier",
  play: async ({ canvas, canvasElement }) => {
    const form = canvasElement.querySelector("form");

    // Zonder `onApply` is de knop altijd zichtbaar om het formulier te versturen
    await expect(canvas.getByRole("button", { name: "Filter" })).toBeVisible();

    await expect(form).toHaveAttribute("action", "/apis");
    await expect(form?.querySelector('input[name="q"]')).toHaveValue(
      "adressen",
    );
    await expect(form?.querySelector('input[name="sortBy"]')).toHaveValue(
      "title",
    );
  },
};

const onApply = fn();

export const AutoApply: Story = {
  name: "Automatisch toepassen",
  args: {
    // Een gewijzigd filter geeft de facetten terug als nieuwe data
    getFilters: () => ({ data: [...filters], error: undefined }),
    onApply,
    autoApplyDelay: 50,
  },
  play: async ({ canvas, userEvent }) => {
    // De filters worden automatisch toegepast, dus de knop verschijnt pas na een wijziging
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();

    await userEvent.click(canvas.getByLabelText(/Kadaster/));

    await waitFor(() => expect(onApply).toHaveBeenCalledTimes(1));
  },
};

/**
 * Zonder JavaScript worden de filters niet automatisch toegepast, dus de knop
 * is altijd zichtbaar.
 */
export const WithoutJavaScript: Story = {
  name: "Zonder JavaScript",
  parameters: { noJs: true },
  args: {
    getFilters: () => ({ data: [...filters], error: undefined }),
    onApply,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Filter" })).toBeVisible();
  },
};
