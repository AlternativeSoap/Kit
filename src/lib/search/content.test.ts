import { describe, expect, it } from "vitest";
import { dictionaries } from "@/i18n/dictionaries";
import { searchContent } from "./content";

describe("searchContent lookups", () => {
  it("keeps postcode hits when a 4-digit UN number also exists", () => {
    const hits = searchContent("2100", dictionaries.da, "da", 8);
    expect(hits.some((hit) => hit.toolId === "postnr")).toBe(true);
  });

  it("treats bare 8 digits as CVR and a possible phone number", () => {
    const hits = searchContent("12345678", dictionaries.en, "en", 8);
    expect(hits.some((hit) => hit.toolId === "cvrcheck")).toBe(true);
    expect(hits.some((hit) => hit.toolId === "telefonnummer")).toBe(true);
  });

  it("finds 3-letter country aliases", () => {
    const hits = searchContent("usa", dictionaries.en, "en", 8);
    expect(hits.some((hit) => hit.id === "verdensatlas:us")).toBe(true);
  });
});
