import { describe, expect, it } from "vitest";
import { normalizeSortParam } from "./normalizeSortParam";

describe("normalizeSortParam", () => {
  it("replaces sortBy and sortOrder and keeps the other params", () => {
    const searchParams = new URLSearchParams(
      "q=adres&sortBy=title&sortOrder=asc&sort=adrScore:desc&organisation=a",
    );

    expect(normalizeSortParam(searchParams)).toBe(true);
    expect(searchParams.toString()).toBe(
      "q=adres&sortBy=adrScore&sortOrder=desc&organisation=a",
    );
  });

  it("does nothing without a sort param", () => {
    const searchParams = new URLSearchParams("q=adres&sortBy=title");

    expect(normalizeSortParam(searchParams)).toBe(false);
    expect(searchParams.toString()).toBe("q=adres&sortBy=title");
  });

  it("drops an invalid value but keeps the current sorting", () => {
    const searchParams = new URLSearchParams("sort=title;drop&sortBy=title");

    expect(normalizeSortParam(searchParams)).toBe(true);
    expect(searchParams.toString()).toBe("sortBy=title");
  });
});
