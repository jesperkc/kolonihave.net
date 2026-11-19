import type { Frontmatter, TBlogSection } from "~/types";

const Sections: TBlogSection[] = [
  { slug: "aaret-i-haven", id: "monthlypost", title: "Året i haven" },
  { slug: "inspiration", id: "inspiration", title: "Inspiration" },
  { slug: "groentsager", id: "groentsager", title: "Grøntsager" },
];

export const allSections: TBlogSection[] = Sections;

export const findSection = (section: string): TBlogSection | undefined => {
  return Sections.filter((s: TBlogSection) => s.slug === section).pop();
};
export const findSections = (section: string): TBlogSection[] | undefined => {
  return Sections.filter((s: TBlogSection) => s.slug === section);
};
