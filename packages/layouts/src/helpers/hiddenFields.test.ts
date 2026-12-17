import { describe, expect, it } from "vitest";
import { withSortFields } from "./hiddenFields";

describe("withSortFields", () => {
  it("replaces the sorting and keeps the other fields", () => {
    expect(
      withSortFields(
        [
          ["q", "adres"],
          ["sortBy", "title"],
          ["sortOrder", "asc"],
        ],
        { sortBy: "version", sortOrder: "desc" },
      ),
    ).toEqual([
      ["q", "adres"],
      ["sortBy", "version"],
      ["sortOrder", "desc"],
    ]);
  });

  it("leaves out a sorting that is not set", () => {
    expect(withSortFields([["sortBy", "title"]], {})).toEqual([]);
  });
});
