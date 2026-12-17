/**
 * Browse groups on the Library page. Membership is explicit so search tags
 * like "fun" do not pull unrelated tools into a category.
 */
export type LibraryCategoryId = "spil";

export type LibraryCategory = {
  id: LibraryCategoryId;
  /** Builtin tool ids shown under this category. */
  toolIds: readonly string[];
};

export const LIBRARY_CATEGORIES: readonly LibraryCategory[] = [
  {
    id: "spil",
    toolIds: [
      "snake",
      "runavoid",
      "dopamin",
      "puzzles",
      "arcade",
      "dice",
      "spinwheel",
      "coinflip",
      "lotto",
      "ottebold",
    ],
  },
] as const;

export function toolIdsForCategory(id: LibraryCategoryId): Set<string> {
  const row = LIBRARY_CATEGORIES.find((c) => c.id === id);
  return new Set(row?.toolIds ?? []);
}
