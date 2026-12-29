import { describe, expect, it } from "vitest";
import { LIBRARY_CATEGORIES } from "@/tools/libraryCategories";

describe("library categories", () => {
  it("includes chess in games", () => {
    const games = LIBRARY_CATEGORIES.find((row) => row.id === "spil");
    expect(games?.toolIds).toContain("skak");
  });

  it("covers money, text, image, Denmark, work environment, and code", () => {
    const ids = LIBRARY_CATEGORIES.map((row) => row.id);
    expect(ids).toEqual(
      expect.arrayContaining([
        "penge",
        "tekst",
        "billede",
        "danmark",
        "arbejdsmiljo",
        "kode",
      ]),
    );
  });
});
