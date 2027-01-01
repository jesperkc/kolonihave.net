export type SearchEntry = {
  section: string;
  slug: string;
  title: string;
  desc: string;
  text: string;
};

export type SearchResult = SearchEntry & {
  excerpt: string;
  /** Every term is in the title, so the post is about what was searched for */
  inTitle: boolean;
};

/** Lowercases and spells out æ, ø and å, so "graeskar" also finds "græskar". */
const fold = (value: string): string => value.toLowerCase().replace(/æ/g, "ae").replace(/ø/g, "oe").replace(/å/g, "aa");

type Term = { folded: string; short: boolean; wordStart: RegExp };

const toTerm = (word: string): Term => ({
  folded: fold(word),
  short: word.length < 3,
  wordStart: new RegExp(`(^|[^\\p{L}\\p{N}])${fold(word)}`, "u"),
});

/**
 * Terms match anywhere in a word, because Danish joins words ("løg" should find
 * "hvidløg"). One and two letter terms only match the start of a word, so "så"
 * doesn't find "også".
 */
const matches = (folded: string, term: Term): boolean => (term.short ? term.wordStart.test(folded) : folded.includes(term.folded));

const excerptFor = (entry: SearchEntry, terms: Term[]): string => {
  const inIntro = fold(`${entry.title} ${entry.desc}`);
  const missing = terms.filter((term) => !matches(inIntro, term));
  if (missing.length === 0 && entry.desc) return entry.desc;
  const sentences = entry.text.split(/\n|(?<=[.!?])\s+/);
  const wanted = missing.length ? missing : terms;
  return sentences.find((sentence) => wanted.some((term) => matches(fold(sentence), term))) ?? entry.desc;
};

export const searchPosts = (entries: SearchEntry[], query: string): SearchResult[] => {
  const terms = query
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .map(toTerm);
  if (terms.length === 0) return [];

  return entries
    .map((entry) => {
      const title = fold(entry.title);
      const desc = fold(entry.desc);
      const text = fold(entry.text);
      let score = 0;
      for (const term of terms) {
        // A term scores for the best place it is found; every term has to be found
        const points = matches(title, term) ? 100 : matches(desc, term) ? 10 : matches(text, term) ? 1 : 0;
        if (!points) return undefined;
        score += title === term.folded ? 1000 : points;
      }
      return { entry, score, inTitle: terms.every((term) => matches(title, term)) };
    })
    .filter((hit) => hit !== undefined)
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title, "da"))
    .map(({ entry, inTitle }) => ({ ...entry, inTitle, excerpt: excerptFor(entry, terms) }));
};
