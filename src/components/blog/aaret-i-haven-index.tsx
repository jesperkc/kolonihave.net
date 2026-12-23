import styles from "~/css/calendar-year-style.module.scss";
import { For, Suspense } from "solid-js";
import type { Post } from "~/types";
import { findSectionPosts, thumbnail } from "~/data/posts";

const thismonth = new Date().getMonth();

const YearPageIndex = () => {
  const posts: Post[] | undefined = findSectionPosts("monthlypost");

  return (
    <div class={[styles["calendar-year-grid"], "mdx"].join(" ")}>
      <h1 class="has-text-centered">Årets gang i kolonihaven</h1>
      <ul>
        {/* <Counter /> */}
        <Suspense>
          <For each={posts}>
            {(month, i) => {
              return (
                <li
                  style={{
                    "--lightcolor": month?.color,
                    "--darkcolor": month?.backgroundColor,
                    "--backgroundColorBox": month?.backgroundColor,
                    "--colorBox": month?.color,
                  }}
                  class={thismonth === i() ? "current-month superellipse" : "superellipse"}
                >
                  <a href={`/blog/aaret-i-haven/${month?.slug}`}>
                    <img src={thumbnail(month?.image)} alt="" width="200" height="200" />
                  </a>
                  <a href={`/blog/aaret-i-haven/${month?.slug}`} class="month-link">
                    <strong>{month?.title}</strong>
                  </a>
                </li>
              );
            }}
          </For>
        </Suspense>
      </ul>
    </div>
  );
};

export default YearPageIndex;
