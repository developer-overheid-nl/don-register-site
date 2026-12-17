import { describe, expect, it } from "vitest";
import { applyExplicitFalseFilters } from "./explicitFalseFilters";

describe("applyExplicitFalseFilters", () => {
  const config = {
    keys: ["publiccode"],
    negateLabels: ["Heeft geen publiccode.yml"],
  };

  it("marks only the configured filters and gives them a negated label", () => {
    const result = applyExplicitFalseFilters(
      [
        { key: "publiccode", label: "Heeft publiccode.yml" },
        { key: "type", label: "Type" },
      ],
      config,
    );

    expect(result).toEqual([
      {
        key: "publiccode",
        isExplicitFalse: true,
        label: ["Heeft publiccode.yml", "Heeft geen publiccode.yml"],
      },
      { key: "type", label: "Type" },
    ]);
  });

  it("passes through missing facets", () => {
    expect(applyExplicitFalseFilters(undefined, config)).toBeUndefined();
  });
});
