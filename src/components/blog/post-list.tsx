import { For } from "solid-js";
import type { Post } from "~/types";

const PostList = (props: { posts?: Post[]; sectionSlug: string; class?: string }) => (
  <ul class={`dash-list ${props.class ?? ""}`}>
    <For each={props.posts}>
      {(post) => (
        <li>
          <a href={`/blog/${props.sectionSlug}/${post.slug}`}>{post.title}</a>
        </li>
      )}
    </For>
  </ul>
);

export default PostList;
