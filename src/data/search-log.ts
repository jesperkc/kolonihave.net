import type { SearchResult } from "./search";

declare global {
  interface Window {
    umami?: { track: (event: string, data: Record<string, unknown>) => void };
  }
}

/**
 * Records a search in Umami, without a database. "search-missing-post" is the
 * list of posts to write: no post title matched, though the word may be
 * mentioned in the text of other posts (`results` says how many).
 */
export const logSearch = (query: string, results: SearchResult[]) => {
  const term = query.trim().toLowerCase().slice(0, 60);
  if (term.length < 2) return;
  const event = results.some((result) => result.inTitle) ? "search" : "search-missing-post";
  window.umami?.track(event, { term, results: results.length });
};
