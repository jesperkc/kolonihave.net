import { useParams, type RouteSectionProps } from "@solidjs/router";
import { createMemo, For } from "solid-js";
import { findSectionPosts } from "~/data/posts";
import Breadcrumbs, { buildBreadCrumbs, TBreadcrumb } from "../breadcrumbs";
import { allSections, findSections } from "~/data/sections";
import { TBlogPost, TBlogSection } from "~/types";
import YearPageIndex from "./aaret-i-haven-index";

const BlogSection = (props: RouteSectionProps<unknown>) => {
  const params = useParams();

  const sections = params.section ? findSections(params.section) : allSections;

  const breadcrumbs = createMemo(() => {
    const arr: TBreadcrumb[] = [
      {
        title: "Blog",
        slug: "blog",
      },
    ];

    if (sections && sections?.length < 2) {
      arr.push({
        title: sections[0].title,
        slug: sections[0].slug || "",
      });
    }

    return buildBreadCrumbs(arr);
  });

  console.log("BlogSectionList section", params.section);

  return (
    <main>
      {sections && breadcrumbs().length > 1 && <Breadcrumbs crumbs={breadcrumbs} />}

      {params.section !== "aaret-i-haven" ? (
        <For each={sections}>{(section) => <BlogSectionList section={section} />}</For>
      ) : (
        <YearPageIndex />
      )}
    </main>
  );
};

const BlogSectionList = ({ section }: { section: TBlogSection }) => {
  const posts = findSectionPosts(section.id);
  console.log("BlogSectionList section", section);

  return (
    <div>
      <h2>{section.title}</h2>
      <br />
      <ul class="dash-list">
        <For each={posts}>
          {(post) => (
            <li>
              <a href={`/blog/${section.slug}/${post.slug}`}>{post?.title}</a>
            </li>
          )}
        </For>
      </ul>
      <br />
      <br />
    </div>
  );
};

export default BlogSection;
