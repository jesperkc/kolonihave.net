import { For } from "solid-js";

export type TBreadcrumb = {
  title: string;
  slug: string;
  href?: string;
  params?: string;
};

export default function Breadcrumbs(props: { crumbs?: TBreadcrumb[] }) {
  const breadcrumbs = () => {
    const path = [""];
    return (props.crumbs ?? []).map((crumb) => {
      path.push(crumb.slug);
      return { ...crumb, href: path.join("/") };
    });
  };

  return (
    <div class="breadcrumbs">
      <For each={breadcrumbs()}>
        {(crumb) => (
          <div>
            <a href={`${crumb.href}${crumb.params ? `?${crumb.params}` : ""}`}>{crumb.title}</a>
          </div>
        )}
      </For>
    </div>
  );
}
