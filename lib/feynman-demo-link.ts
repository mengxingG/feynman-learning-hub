/**
 * Demo deep-link for `/learning`. Uses `NEXT_PUBLIC_DEMO_PAGE_ID` when set; otherwise a public placeholder.
 * Server and client: `NEXT_PUBLIC_*` is inlined at build time for client bundles.
 */
export function getFeynmanLearningDemoHref(): string {
  const id =
    process.env.NEXT_PUBLIC_DEMO_PAGE_ID?.trim() || "REPLACE_WITH_YOUR_DEMO_PAGE_ID";
  const title = encodeURIComponent("Demo Topic");
  return `/learning?itemId=${encodeURIComponent(id)}&title=${title}`;
}

/** @deprecated Prefer `getFeynmanLearningDemoHref()` if the link must react to env at call time. */
export const FEYNMAN_LEARNING_DEMO_HREF = getFeynmanLearningDemoHref();
