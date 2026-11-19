import { Database } from "database.types";

export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Post = Database['public']['Tables']['posts']['Row'];
export type Section = Database['public']['Tables']['sections']['Row'];
export type Thread = Database['public']['Tables']['threads']['Row'];


export type TBlogSection = {
  id: string;
  slug: string;
  title: string;
}

export type TBlogPost = {
  slug: string;
  title: string;
}
// export type Post = {
//   title: string;
//   date: Date;
//   slug: string;
//   tags: string[];
//   series?: string;
//   image?: string;
//   featuredImageDesc?: string;
//   desc: string;
//   index: number;
//   color?: string;
//   backgroundColor?: string;
// };

export type Tag = {
  // id/name of tag
  id: string;
  // indexes of posts with tag (they point to the posts list coming from virtual:blog-posts)
  posts: number[];
};

export type Series = {
  id: string;
  posts: number[];
};

export interface Frontmatter {
  title?: string;
  date?: string;
  description?: string;
  [key: string]: any;
}
// export interface Profile {
//   id: string;
//   username: string;
//   first_name: string;
//   last_name: string;
//   is_admin: boolean;
//   is_moderator: boolean;
//   updated_at: string;
// }

// export interface Section {
//   id: string;
//   name: string;
//   name_insensitive: string;
//   slug: string;
//   description: string;
//   thread_count: number;
//   created_at: string;
//   updated_at: string;
// }

// export interface Thread {
//   id: string;
//   slug: string;
//   section_id: string;
//   title: string;
//   author_id: string;
//   is_pinned: boolean;
//   is_locked: boolean;
//   reply_count: number;
//   created_at: string;
//   updated_at: string;
//   last_post_at: string;
//   profiles: Profile;
// }

export interface ForumPost {
  id: string;
  thread_id: string;
  author_id: string;
  content: string;
  is_edited: boolean;
  created_at: string;
  updated_at: string;
  profiles: Profile;
}
