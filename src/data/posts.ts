// @ts-expect-error
import Posts from "./posts.json";
import type { Frontmatter, Post, PostSeries } from "~/types";

export const posts: Post[][] = Object.keys(Posts).map((key: string) => {
  return Posts[key].map((p: Post, i: number) => ({
    ...p,
    index: i,
    // date: new Date(p.date),
  }));
});

export const findSectionPosts = (section: string): Post[] | undefined => {
  return Posts[section];
};

export const getMonthlyPost = (): Post => {
  const date = new Date();
  return Posts["monthlypost"][date.getMonth()];
};

const SPRING = 1;
const SUMMER = 2;
const AUTUMN = 3;
const WINTER = 4;

export const getCurrentSeason = (): number => {
  const month = new Date().getMonth();
  if (month < 2 || month === 11) return WINTER;
  if (month < 5) return SPRING;
  if (month < 8) return SUMMER;
  return AUTUMN;
};

/** Posts from the current season first, then the seasons that follow it. */
export const findSeasonalPosts = (section: string): Post[] => {
  const current = getCurrentSeason();
  const distance = (post: Post) => (Number(post.season ?? current) - current + 4) % 4;
  return [...(findSectionPosts(section) ?? [])].sort((a, b) => distance(a) - distance(b));
};

/** Small WebP version of a month illustration, see public/images/blog/thumbs. */
export const thumbnail = (image?: string): string =>
  image?.replace(/^\/images\/blog\/(.+)\.\w+$/, "/images/blog/thumbs/$1.webp") ?? "";

export const findPost = (
  section: string | undefined,
  slug: string
): Frontmatter | undefined => {
  if (!section || !slug) return undefined;
  for (const post of Posts[section]) {
    if (post.slug === slug) return post;
  }
  return undefined;
};

export const findPrevPost = (
  section: string | undefined,
  slug: string
): Post | undefined => {
  // find previous post in array
  if (!section || !slug) return undefined;
  let prevPost: Post | undefined;
  for (const post of Posts[section]) {
    if (post.slug === slug) return prevPost;
    prevPost = post;
  }
};

export const findNextPost = (
  section: string | undefined,
  slug: string
): Post | undefined => {
  // find next post in array
  if (!section || !slug) return undefined;
  let found = false;
  for (const post of Posts[section]) {
    if (found) return post;
    if (post.slug === slug) found = true;
  }
};
