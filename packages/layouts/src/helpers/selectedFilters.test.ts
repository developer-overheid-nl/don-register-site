import type { SelectedFiltersMap } from "@developer-overheid-nl/don-register-components";
import { describe, expect, it } from "vitest";
import { firstOf, selectedFiltersToEntries } from "./selectedFilters";

describe("firstOf", () => {
  it("returns a string as is", () => {
    expect(firstOf("a")).toBe("a");
  });

  it("returns the first element of a tuple", () => {
    expect(firstOf(["a", "Label"])).toBe("a");
  });
});

describe("selectedFiltersToEntries", () => {
  it("flattens keys and values with labels", () => {
    const filters: SelectedFiltersMap = new Map<
      string | [string, string],
      Array<string | [string, string]>
    >([
      [
        ["type", "Type"],
        [
          ["a", "A"],
          ["b", "B"],
        ],
      ],
      ["plain", ["x"]],
    ]);

    expect(selectedFiltersToEntries(filters)).toEqual([
      ["type", "a"],
      ["type", "b"],
      ["plain", "x"],
    ]);
  });

  it("returns nothing without filters", () => {
    expect(selectedFiltersToEntries(undefined)).toEqual([]);
    expect(selectedFiltersToEntries(null)).toEqual([]);
  });
});
