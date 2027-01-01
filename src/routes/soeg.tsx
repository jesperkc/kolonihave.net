import { Title } from "@solidjs/meta";
import { useSearchParams } from "@solidjs/router";
import { createMemo, createSignal, For, onCleanup, onMount, Show } from "solid-js";
import { searchPosts, type SearchEntry } from "~/data/search";
import { logSearch } from "~/data/search-log";
import { findSection } from "~/data/sections";

const SearchPage = () => {
  const [params, setParams] = useSearchParams();
  const [entries, setEntries] = createSignal<SearchEntry[]>();
  const [failed, setFailed] = createSignal(false);
  const [query, setQuery] = createSignal("");
  let input: HTMLInputElement | undefined;
  let pause: ReturnType<typeof setTimeout> | undefined;
  let logged = "";

  onMount(() => {
    // The page is prerendered without a query, so read ?q= only in the browser
    setQuery(input?.value || String(params.q ?? ""));
    input?.focus();
    import("virtual:search-index").then(
      (index) => setEntries(index.default),
      () => setFailed(true)
    );
  });

  const results = createMemo(() => searchPosts(entries() ?? [], query()));

  // Waits for a pause in the typing, so half-written words aren't recorded
  const update = (value: string) => {
    setQuery(value);
    clearTimeout(pause);
    pause = setTimeout(commit, 1500);
  };

  const record = () => {
    const term = query().trim();
    if (!entries() || term === logged) return;
    logged = term;
    logSearch(term, results());
  };

  const commit = () => {
    clearTimeout(pause);
    record();
    // Keeps the search when going back from a post
    setParams({ q: query() || undefined }, { replace: true, scroll: false });
  };

  // Leaving the page before the pause is over still counts as a search
  onCleanup(() => {
    clearTimeout(pause);
    record();
  });

  const status = () => {
    if (failed()) return "Søgningen kunne ikke hentes. Prøv at genindlæse siden.";
    if (!query().trim()) return "";
    if (!entries()) return "Søger…";
    const count = results().length;
    if (count === 0) return `Ingen indlæg matcher “${query().trim()}”.`;
    return `${count} indlæg`;
  };

  return (
    <main class="search-page">
      <Title>Søg | Kolonihave.net</Title>
      <h1>Søg</h1>
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          commit();
        }}
      >
        <label for="search-input">Søg i alle tips, tricks, artikler og gode råd</label>
        <input
          ref={input}
          id="search-input"
          type="search"
          name="q"
          autocomplete="off"
          placeholder="Fx tomater, beskæring eller kompost"
          value={query()}
          onInput={(event) => update(event.currentTarget.value)}
        />
      </form>
      <p class="search-status" role="status">
        {status()}
      </p>
      <Show when={results().length > 0}>
        <ul class="search-results" onClick={commit}>
          <For each={results()}>
            {(post) => (
              <li>
                <a href={`/blog/${post.section}/${post.slug}`}>{post.title}</a>
                <span class="search-section">{findSection(post.section)?.title}</span>
                <p>{post.excerpt}</p>
              </li>
            )}
          </For>
        </ul>
      </Show>
    </main>
  );
};

export default SearchPage;
