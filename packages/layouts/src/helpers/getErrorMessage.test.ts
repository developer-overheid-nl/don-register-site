import { describe, expect, it } from "vitest";
import { getErrorMessage } from "./getErrorMessage";

describe("getErrorMessage", () => {
  it("prefers message, then error_msg, then detail", () => {
    expect(getErrorMessage({ message: "a", error_msg: "b", detail: "c" })).toBe(
      "a",
    );
    expect(getErrorMessage({ error_msg: "b", detail: "c" })).toBe("b");
    expect(getErrorMessage({ detail: "c" })).toBe("c");
  });

  it("returns undefined when there is no usable message", () => {
    expect(getErrorMessage({ message: "" })).toBeUndefined();
    expect(getErrorMessage(null)).toBeUndefined();
    expect(getErrorMessage("text")).toBeUndefined();
  });
});
