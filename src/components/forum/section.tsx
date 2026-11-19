import { createEffect, createMemo, createResource, For } from "solid-js";
import { useParams } from "@solidjs/router";
import { Profile, Thread } from "~/types";
import Breadcrumbs, { buildBreadCrumbs, TBreadcrumb } from "../breadcrumbs";
import { getSectionWithThreads } from "~/database/forum.api";
import ForumLayout from "./forumLayout";
import { useForum } from "~/context/forumContext";
import { formatDistance } from "date-fns";
import { da } from "date-fns/locale";
export interface ThreadWithAuthor extends Thread {
  profiles: Profile;
}

const getSectionData = async (section: string) => {
  const { data, error } = await getSectionWithThreads(section);
  // console.log(data);
  if (data) {
    return data;
  }
};

const ForumSection = () => {
  const params = useParams<{ section: string }>();
  const { dataShouldRefresh, setDataShouldRefresh } = useForum();

  const [section, { refetch }] = createResource(() => params.section, getSectionData, { name: params.section });

  createEffect(() => {
    if (dataShouldRefresh() > 1) {
      refetch();
    }
  });
  const breadcrumbs = createMemo(() => {
    const arr: TBreadcrumb[] = [
      {
        title: "Forum",
        slug: "forum",
      },
      {
        title: section()?.name || "..",
        slug: section()?.slug!,
      },
    ];

    return buildBreadCrumbs(arr);
  });

  return (
    <main>
      <ForumLayout breadcrumbs={breadcrumbs}>
        <div class="space-y-4">
          <div class="flex justify-between items-center mb-6">
            <h2>{section()?.name}</h2>
          </div>

          <For each={section()?.threads}>
            {(thread) => (
              <div class="forum-section">
                <a href={`/forum/${section()?.slug}/${thread.slug}`} class="block">
                  <h4>
                    {thread.is_pinned && "📌 "}
                    {thread.title}
                  </h4>
                  <div class="flex justify-between text-sm mt-2">
                    <span>
                      <span>Af {thread.profiles.first_name} </span>
                      for {formatDistance(new Date(thread.last_post_at), new Date(), { locale: da, includeSeconds: true, addSuffix: true })}
                    </span>
                    <span>{thread.reply_count} svar</span>
                  </div>
                </a>
              </div>
            )}
          </For>
        </div>
      </ForumLayout>
    </main>
  );
};

export default ForumSection;
