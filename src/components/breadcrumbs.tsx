import { Accessor, createEffect, createSignal, For } from "solid-js";
import ArrowSvg from "/src/assets/svg/icon-arrow-16.svg";

export type TBreadcrumb = {
  title: string;
  slug: string;
  href?: string;
  params?: string;
};

export const buildBreadCrumbs = (arr: TBreadcrumb[]) => {
  const href = [""];
  arr.forEach((crumb) => {
    href.push(crumb.slug);
    crumb.href = href.join("/");
  });

  console.log("breadcrumbs arr", arr);

  return arr;
};

export default function Breadcrumbs({ crumbs }: { crumbs: Accessor<TBreadcrumb[]> }) {
  return (
    <div class="breadcrumbs">
      <ArrowSvg />
      <For each={crumbs()}>
        {(crumb) => {
          return (
            <div>
              <a href={`${crumb.href}${crumb.params ? `?${crumb.params}` : ""}`}>{crumb.title}</a>
            </div>
          );
        }}
      </For>
    </div>
  );
}
