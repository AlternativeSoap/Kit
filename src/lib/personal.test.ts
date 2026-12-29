import { describe, expect, it } from "vitest";
import { MAX_PINS } from "./personal";

describe("pins", () => {
  it("caps favorites at 16", () => {
    expect(MAX_PINS).toBe(16);
  });
});
