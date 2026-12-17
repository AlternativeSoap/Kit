/**
 * Browse groups on the Library page. Membership is explicit so search tags
 * like "fun" do not pull unrelated tools into a category.
 */
export type LibraryCategoryId = "spil" | "hverdag" | "beregn" | "sundhed";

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
  {
    id: "hverdag",
    toolIds: [
      "qr",
      "password",
      "dato",
      "helligdage",
      "pakkeliste",
      "shoesize",
      "clothingsize",
      "barcode",
      "vcard",
      "maling",
      "fliser",
      "gardin",
      "flyttekasser",
      "beslutning",
      "postnr",
      "underskrift",
    ],
  },
  {
    id: "beregn",
    toolIds: [
      "moms",
      "procent",
      "lon",
      "lommeregner",
      "enheder",
      "tip",
      "lan",
      "matematik",
    ],
  },
  {
    id: "sundhed",
    toolIds: [
      "bmi",
      "calorie",
      "sleep",
      "water",
      "idealweight",
      "bodyfat",
      "pace",
      "promille",
      "ernaring",
      "termin",
      "aeglosning",
      "blodtype",
    ],
  },
] as const;

export function toolIdsForCategory(id: LibraryCategoryId): Set<string> {
  const row = LIBRARY_CATEGORIES.find((c) => c.id === id);
  return new Set(row?.toolIds ?? []);
}

export function isLibraryCategoryId(value: string): value is LibraryCategoryId {
  return LIBRARY_CATEGORIES.some((c) => c.id === value);
}
