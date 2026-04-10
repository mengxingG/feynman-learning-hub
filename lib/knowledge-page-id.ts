/** Query `itemId` values that must not trigger Notion/API fetches (demo placeholders). */
const PLACEHOLDER_KNOWLEDGE_PAGE_IDS = new Set([
  "REPLACE_WITH_YOUR_DEMO_PAGE_ID",
  "REPLACE_WITH_PUBLIC_DEMO_ITEM_ID",
]);

/**
 * Normalizes `?itemId=` from the URL: empty or known placeholders mean “no item selected”.
 */
export function normalizeKnowledgePageIdParam(raw: string | null | undefined): string {
  const t = String(raw ?? "").trim();
  if (!t) return "";
  if (PLACEHOLDER_KNOWLEDGE_PAGE_IDS.has(t)) return "";
  return t;
}
