/**
 * Browse groups on the Library page. Membership is explicit so search tags
 * like "fun" do not pull unrelated tools into a category.
 */
export type LibraryCategoryId =
  | "spil"
  | "hverdag"
  | "beregn"
  | "sundhed"
  | "penge"
  | "tekst"
  | "billede"
  | "danmark"
  | "arbejdsmiljo"
  | "kode";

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
      "skak",
      "dice",
      "spinwheel",
    ],
  },
  {
    id: "hverdag",
    toolIds: [
      "qr",
      "qrscan",
      "password",
      "dato",
      "helligdage",
      "pakkeliste",
      "indkob",
      "todo",
      "noter",
      "paamindelser",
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
      "vejr",
      "coinflip",
      "lotto",
      "ottebold",
      "recipe",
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
      "mortgage",
      "amortisering",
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
  {
    id: "penge",
    toolIds: [
      "lon",
      "moms",
      "valuta",
      "currencyapprox",
      "budget",
      "forbrug",
      "faktura",
      "lan",
      "mortgage",
      "su",
      "ejendomsskat",
      "borneydelse",
      "feriepenge",
      "kilometerpenge",
      "braendstof",
    ],
  },
  {
    id: "tekst",
    toolIds: [
      "skriv",
      "wordcount",
      "markdown",
      "text",
      "ocr",
      "pdfclean",
      "noter",
      "json",
    ],
  },
  {
    id: "billede",
    toolIds: [
      "imgcompress",
      "pdf",
      "ocr",
      "gifmaker",
      "bgremove",
      "qr",
      "qrscan",
      "palette",
    ],
  },
  {
    id: "danmark",
    toolIds: [
      "postnr",
      "helligdage",
      "cvrcheck",
      "lon",
      "su",
      "ejendomsskat",
      "zoner",
      "nummerplade",
      "telefonnummer",
      "unnr",
      "affald",
    ],
  },
  {
    id: "arbejdsmiljo",
    toolIds: ["apv", "atregler", "overenskomst", "arbejdsmiljoeloven", "sikkerhedsrunde"],
  },
  {
    id: "kode",
    toolIds: [
      "json",
      "regex",
      "hash",
      "jwt",
      "uuid",
      "encode",
      "cron",
      "cidr",
      "diff",
      "csvexcel",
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
