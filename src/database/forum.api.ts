import { supabase } from "~/supabaseClient";
import { Post, Section } from "~/types";

export const getSections = async () => {
  try {
    const { data, error } = await supabase.from("sections").select("*").order("name");

    if (error) throw error;
    return {data: data};
  } catch (err) {
    return {error: err};
  }
};


export const getSection = async (section: string) => {
  try {
    const { data, error } = await supabase.from("sections").select("*").eq("slug", section).single();

    if (error) throw error;
    return {data: data};
  } catch (err) {
    return {error: err};
  }
};

export const getSectionWithThreads = async (section: string) => {
  try {
    const { data, error } = await supabase.from("sections").select(
      `
    id,
    name,
    slug,
    threads (
      id,
      slug,
      is_pinned,
      title,
      reply_count,
      last_post_at,
      profiles (
        id,
        first_name
      )
    )
  `
    ).eq("slug", section).order('created_at',{ascending: false, foreignTable: 'threads'}).single();

    console.log('Server',data, error);
    if (error) throw error;
    return {data: data};
  } catch (err) {
    return {error: err};
  }
};


interface IgetThreadPosts {
  id: string;
  posts: {
      id: string;
      content: string;
      profiles: {
        id: string;
        first_name: string;
      }[]
  }[]

}
interface IgetThreadThreads {
  id: string;
    slug: string;
    is_pinned: boolean;
    title: string;
    reply_count: number;
    last_post_at: string;
    sections: {
        id: string;
        slug: string;
        name: string;
    }
}
interface IgetThread {
  posts: IgetThreadPosts
  thread: IgetThreadThreads
}

export const getThread = async (thread: string, section: string) => {
  try {
    const { data: sectionData, error: sectionError } = await supabase.from("threads").select(
      `
      id,
      slug,
      is_pinned,
      title,
      reply_count,
      last_post_at,
      sections (
        id,
        slug,
        name
      )
    `
    ).eq("slug", thread).single();

    const { data: postsData, error: postsError } = await supabase.from("threads").select(
      `
      id,
      author_id,
      posts (
        id,
        thread_id,
        content,
        created_at,
        parent_id,
        profiles:author_id (
          id,
          first_name
        )
      ),
      profiles:author_id (
        id,
        first_name
      )
    `
    ).eq("slug", thread).single();

    // console.log('postsData',postsData);
    if (postsError) throw postsError;

    const postsDataMapped = postsData.posts.filter((p: any)=>p.parent_id === null);
    // postsDataMapped.map((post)=>{
    //   post.posts = postsData.posts.filter((p: any)=>p.parent_id === post.id);
    //   return post;
    // })
    console.log('postsDataMapped',postsDataMapped);

    return {data: {posts: {thread: postsData, posts: postsDataMapped}, thread: sectionData}};
  } catch (err) {
    return {error: err};
  }
};


export const getThreads = async (sectionId: string) => {
  try {

    const { data, error } = await supabase
        .from("threads")
        .select(
          `
          *,
          profiles:author_id (*)
        `
        )
        .eq("section_id", sectionId)
        .order("is_pinned", { ascending: false })
        .order("last_post_at", { ascending: false });

    if (error) throw error;
    return {data: data};
  } catch (err) {
    return {error: err};
  }
};
