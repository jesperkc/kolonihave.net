import { For } from "solid-js";
import { findSectionPosts, thumbnail } from "~/data/posts";

const MonthGrid = () => {
  const currentMonth = new Date().getMonth();

  return (
    <ul class="month-grid">
      <For each={findSectionPosts("monthlypost")}>
        {(month, i) => (
          <li>
            <a
              href={`/blog/aaret-i-haven/${month.slug}`}
              class={i() === currentMonth ? "current-month" : ""}
              style={{ "--monthBackground": month.backgroundColor, "--monthColor": month.color }}
            >
              <img src={thumbnail(month.image)} alt="" width="200" height="200" loading="lazy" />
              {month.title}
            </a>
          </li>
        )}
      </For>
    </ul>
  );
};

export default MonthGrid;
