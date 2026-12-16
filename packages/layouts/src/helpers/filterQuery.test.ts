import type { SelectedFiltersMap } from "@developer-overheid-nl/don-register-components";
import { describe, expect, it } from "vitest";
import { getFilterQuery } from "./filterQuery";

const filters: SelectedFiltersMap = new Map<
  string | [string, string],
  Array<string | [string, string]>
>([
  [
    ["softwareType", "Type"],
    [
      ["addon", "Add-on"],
      ["standalone/backend", "Backend"],
    ],
  ],
  [["publiccode", "publiccode.yml"], [["true", "Heeft publiccode.yml"]]],
]);

const base = {
  filters,
  searchTerm: "adres",
  sortBy: "title",
  sortOrder: "asc",
};

describe("getFilterQuery", () => {
  it("keeps search term, filters and sorting", () => {
    expect(getFilterQuery(base).toString()).toBe(
      "q=adres&softwareType=addon&softwareType=standalone%2Fbackend&publiccode=true&sortBy=title&sortOrder=asc",
    );
  });

  it("leaves out an empty search term", () => {
    expect(getFilterQuery({ ...base, searchTerm: "" }).has("q")).toBe(false);
  });

  it("removes a single filter value", () => {
    expect(
      getFilterQuery({
        ...base,
        withoutFilter: ["softwareType", "addon"],
      }).getAll("softwareType"),
    ).toEqual(["standalone/backend"]);
  });

  it("toggles an explicit-false filter instead of removing it", () => {
    expect(
      getFilterQuery({
        ...base,
        withoutFilter: ["publiccode", "true"],
        explicitFalseFilters: ["publiccode"],
      }).get("publiccode"),
    ).toBe("false");
  });

  it("removes a filter that has no explicit false state", () => {
    expect(
      getFilterQuery({ ...base, withoutFilter: ["publiccode", "true"] }).has(
        "publiccode",
      ),
    ).toBe(false);
  });

  it("removes the search term", () => {
    expect(getFilterQuery({ ...base, withoutSearchTerm: true }).has("q")).toBe(
      false,
    );
  });

  it("removes all filters and the search term but keeps sorting", () => {
    expect(getFilterQuery({ ...base, withoutFilters: true }).toString()).toBe(
      "sortBy=title&sortOrder=asc",
    );
  });
});
