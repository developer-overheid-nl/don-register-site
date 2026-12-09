import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getSelectedFilters, getSelectedFiltersMap } from "../selectedFilters";
import { FilterType, type SearchSelectFilterData } from "../types";
import SearchSelectFilter from "./SearchSelectFilter";

// The API leaves `options` out when a filter has no options, for example when a
// search leaves no results (`GET /v1/repositories/filters?q=...`).
const withoutOptions = {
  key: "organisation",
  label: "Organisatie",
  description: "Kies een organisatie.",
  type: FilterType.SearchMulti,
  showTop: 10,
} as SearchSelectFilterData;

describe("SearchSelectFilter", () => {
  it.each([false, true])(
    "renders without options (multiple: %s)",
    (multiple) => {
      expect(() =>
        renderToString(
          <SearchSelectFilter
            facet={withoutOptions}
            multiple={multiple}
            onChange={() => {}}
          />,
        ),
      ).not.toThrow();
    },
  );

  it("still renders its options", () => {
    const html = renderToString(
      <SearchSelectFilter
        facet={{
          ...withoutOptions,
          options: [
            { value: "rvig", label: "RvIG", count: 2, selected: true },
            { value: "kvk", label: "KvK", count: 1, selected: false },
          ],
        }}
        multiple
        onChange={() => {}}
      />,
    );

    expect(html).toContain("RvIG");
    expect(html).toContain("KvK");
  });
});

describe("selected filters without options", () => {
  it("returns no selection", () => {
    expect(getSelectedFilters([withoutOptions])).toEqual({});
    expect(getSelectedFiltersMap([withoutOptions]).size).toBe(0);
  });
});
