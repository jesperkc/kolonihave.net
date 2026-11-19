import { createEffect, createMemo, createResource, createSignal, For } from "solid-js";
import { useParams } from "@solidjs/router";
import { Post, Profile, Section } from "~/types";
import { ThreadWithAuthor } from "./section";
import { supabase } from "~/supabaseClient";
import Breadcrumbs, { buildBreadCrumbs, TBreadcrumb } from "../breadcrumbs";
import { getThread } from "~/database/forum.api";
import ForumLayout from "./forumLayout";
import { Button } from "../ui/button";
import WobblyLine from "../wobbly-line";
import { formatRelative } from "date-fns";

interface PostWithAuthor extends Post {
  profiles: Profile;
}

const getThreadData = async (params: { thread: string; section: string }) => {
  const { data, error } = await getThread(params.thread, params.section);
  if (data) {
    return data;
  }
};

const ForumThread = () => {
  const params = useParams<{ thread: string; section: string }>();

  const [threadData] = createResource(params, getThreadData);

  const [posts, setPosts] = createSignal<PostWithAuthor[]>([]);
  const [newPost, setNewPost] = createSignal("");

  const createPost = async (): Promise<void> => {
    if (!newPost().trim()) return;

    try {
      const { data: userData, error: authError } = await supabase.auth.getUser();
      console.log("userData", userData, authError);
      if (authError) throw authError;
      if (!userData.user) throw new Error("Must be logged in to post");

      const { data, error } = await supabase
        .from("posts")
        .insert({
          thread_id: threadData()?.thread?.id!,
          author_id: userData.user.id,
          content: newPost(),
        })
        .select(
          `
          *,
          profiles:author_id (*)
        `
        )
        .single();

      console.log("data", data, error);
      if (error) throw error;
      setPosts([...posts(), data]);
      setNewPost("");
    } catch (err) {
      // setError(err instanceof Error ? err.message : "An error occurred");
    }
  };

  const breadcrumbs = createMemo(() => {
    const arr: TBreadcrumb[] = [
      {
        title: "Forum",
        slug: "forum",
      },
      {
        title: threadData()?.thread?.sections.name || "",
        slug: threadData()?.thread?.sections.slug || "",
      },
      {
        title: threadData()?.thread?.title || "",
        slug: threadData()?.thread?.slug || "",
      },
    ];

    return buildBreadCrumbs(arr);
  });

  return (
    <main>
      <ForumLayout breadcrumbs={breadcrumbs}>
        <div class="space-y-6">
          <h3>{threadData()?.thread?.title}</h3>

          <For each={threadData()?.posts.posts}>
            {(post) => (
              <>
                <div class="thread-post">
                  <div class="flex justify-between items-center mb-2">
                    <span class="font-semibold">{post.profiles.first_name}</span>
                    <span class="text-sm ">{formatRelative(new Date(post.created_at), new Date(), {})}</span>
                  </div>
                  <p class="">{post.content}</p>
                </div>
              </>
            )}
          </For>

          <WobblyLine />

          <div class="mt-8">
            <h3 class="text-lg font-semibold mb-4">Svar</h3>
            <textarea
              class="w-full p-2 border rounded-lg"
              rows="4"
              placeholder="Skriv dit svar..."
              value={newPost()}
              onInput={(e) => setNewPost(e.target.value)}
            />
            <Button class="mt-2 px-4 py-2 button-green" onClick={createPost}>
              Svar
            </Button>
          </div>
        </div>
      </ForumLayout>
    </main>
  );
};

export default ForumThread;
