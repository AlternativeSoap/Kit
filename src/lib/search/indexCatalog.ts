import { tools } from "@/tools/registry";
import type { ToolDefinition } from "@/tools/types";
import { normalize, tokenize } from "./normalize";
import { expandToken } from "./synonyms";

/**
 * Inverted token index for fast candidate prefiltering before full scoring.
 * Built once per page lifetime from the static catalog.
 */
type CatalogIndex = {
  /** Normalized token → tool ids that contain it. */
  tokenToIds: Map<string, string[]>;
  /** Sorted token list for prefix scans. */
  tokens: string[];
  byId: Map<string, ToolDefinition>;
};

let catalogIndex: CatalogIndex | null = null;

function addToken(
  map: Map<string, Set<string>>,
  raw: string,
  toolId: string,
) {
  for (const token of tokenize(raw)) {
    if (token.length < 2) continue;
    let set = map.get(token);
    if (!set) {
      set = new Set();
      map.set(token, set);
    }
    set.add(toolId);
  }
}

function buildCatalogIndex(): CatalogIndex {
  const nested = new Map<string, Set<string>>();
  const byId = new Map<string, ToolDefinition>();

  for (const tool of tools) {
    byId.set(tool.id, tool);
    addToken(nested, tool.id, tool.id);
    addToken(nested, tool.slug, tool.id);
    addToken(nested, tool.name, tool.id);
    for (const alias of tool.aliases) addToken(nested, alias, tool.id);
    for (const intent of tool.intents ?? []) addToken(nested, intent, tool.id);
    for (const tag of tool.tags ?? []) addToken(nested, tag, tool.id);
    for (const format of tool.formats ?? []) addToken(nested, format, tool.id);
    for (const capability of tool.capabilities ?? []) {
      addToken(nested, capability, tool.id);
    }
  }

  const tokenToIds = new Map<string, string[]>();
  for (const [token, set] of nested) {
    tokenToIds.set(token, Array.from(set));
  }

  return {
    tokenToIds,
    tokens: Array.from(tokenToIds.keys()).sort(),
    byId,
  };
}

export function getCatalogIndex(): CatalogIndex {
  if (!catalogIndex) catalogIndex = buildCatalogIndex();
  return catalogIndex;
}

function idsForNormalizedToken(index: CatalogIndex, token: string): string[] {
  const exact = index.tokenToIds.get(token);
  if (exact && token.length >= 4) return exact;

  // Prefix / short-token: collect matching catalog tokens.
  const out = new Set<string>(exact ?? []);
  if (token.length < 2) return Array.from(out);

  // Binary-search start of prefix range, then scan while prefix matches.
  let lo = 0;
  let hi = index.tokens.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (index.tokens[mid]! < token) lo = mid + 1;
    else hi = mid;
  }
  for (let i = lo; i < index.tokens.length; i++) {
    const catalogToken = index.tokens[i]!;
    if (!catalogToken.startsWith(token)) break;
    const ids = index.tokenToIds.get(catalogToken);
    if (ids) for (const id of ids) out.add(id);
  }

  return Array.from(out);
}

/**
 * Candidate tool ids for a match query. Returns null when the query is too
 * short or empty — callers should fall back to a full scan.
 */
export function candidateIdsForQuery(matchQuery: string): Set<string> | null {
  const q = normalize(matchQuery).trim();
  if (q.length < 2) return null;

  const index = getCatalogIndex();
  const rawTokens = tokenize(q).filter((t) => t.length >= 2);
  const forms =
    rawTokens.length > 0
      ? rawTokens.flatMap((t) => expandToken(t))
      : expandToken(q);

  if (forms.length === 0) return null;

  // Union of synonym/token hits keeps recall for typos and multi-word queries.
  // Full scoring still enforces coverage.
  const out = new Set<string>();
  for (const form of forms) {
    if (form.length < 2) continue;
    for (const id of idsForNormalizedToken(index, form)) out.add(id);
  }

  // Empty index hit: fall back so fuzzy/description matches still work.
  if (out.size === 0) return null;
  return out;
}

export function toolsForCandidateIds(
  ids: Set<string> | null,
): ToolDefinition[] {
  if (!ids) return tools;
  const index = getCatalogIndex();
  const list: ToolDefinition[] = [];
  for (const id of ids) {
    const tool = index.byId.get(id);
    if (tool) list.push(tool);
  }
  // Always include a small safety net: if the index under-recalled, full scan
  // is handled by the caller when list is empty.
  return list.length > 0 ? list : tools;
}
