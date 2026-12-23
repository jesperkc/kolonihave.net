import { Title } from "@solidjs/meta";
import { useParams, type RouteSectionProps } from "@solidjs/router";
import { For, Match, Show, Switch } from "solid-js";
import { Dynamic } from "solid-js/web";
import { findSectionPosts } from "~/data/posts";
import { allSections, findSection } from "~/data/sections";
import type { Section } from "~/types";
import Breadcrumbs from "../breadcrumbs";
import YearPageIndex from "./aaret-i-haven-index";
import MonthGrid from "./month-grid";
import PostList from "./post-list";

const seasons = [
  { id: 1, title: "Forår" },
  { id: 2, title: "Sommer" },
  { id: 3, title: "Efterår" },
  { id: 4, title: "Vinter" },
];

const BlogSection = (_props: RouteSectionProps<unknown>) => {
  const params = useParams();
  const section = () => (params.section ? findSection(params.section) : undefined);

  return (
    <main>
      <Title>{`${section()?.title ?? "Blog"} | Kolonihave.net`}</Title>
      <Show when={section()} keyed fallback={<For each={allSections}>{(s) => <SectionOverview section={s} heading="h2" />}</For>}>
        {(s) => (
          <>
            <Breadcrumbs crumbs={[{ title: "Blog", slug: "blog" }, s]} />
            <Show when={s.id === "monthlypost"} fallback={<SectionOverview section={s} heading="h1" />}>
              <YearPageIndex />
            </Show>
          </>
        )}
      </Show>
    </main>
  );
};

const SectionOverview = (props: { section: Section; heading: "h1" | "h2" }) => {
  const posts = () => findSectionPosts(props.section.id) ?? [];
  const usedSeasons = () => seasons.filter((season) => posts().some((post) => Number(post.season) === season.id));

  return (
    <section class="section-overview">
      <Dynamic component={props.heading}>{props.section.title}</Dynamic>
      <Switch fallback={<PostList posts={posts()} sectionSlug={props.section.slug} class="columns" />}>
        <Match when={props.section.id === "monthlypost"}>
          <MonthGrid />
        </Match>
        <Match when={props.section.id === "inspiration"}>
          <div class="season-columns">
            <For each={usedSeasons()}>
              {(season) => (
                <div>
                  <Dynamic component={props.heading === "h1" ? "h2" : "h3"} class="season-title">
                    {season.title}
                  </Dynamic>
                  <PostList posts={posts().filter((post) => Number(post.season) === season.id)} sectionSlug={props.section.slug} />
                </div>
              )}
            </For>
          </div>
        </Match>
      </Switch>
    </section>
  );
};

export default BlogSection;
