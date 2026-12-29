import { describe, expect, it } from "vitest";
import manifest from "@/app/manifest";

describe("GitHub Pages paths", () => {
  it("keeps local start_url at the site root", () => {
    const previous = process.env.GITHUB_PAGES;
    process.env.GITHUB_PAGES = "";
    const local = manifest();
    expect(local.start_url).toBe("/");
    expect(local.id).toBe("/");
    process.env.GITHUB_PAGES = previous;
  });

  it("prefixes Pages paths with /Kit", () => {
    const previous = process.env.GITHUB_PAGES;
    process.env.GITHUB_PAGES = "true";
    const pages = manifest();
    expect(pages.start_url).toBe("/Kit/");
    expect(pages.scope).toBe("/Kit/");
    expect(pages.shortcuts?.[1]?.url).toBe("/Kit/library");
    process.env.GITHUB_PAGES = previous;
  });
});
