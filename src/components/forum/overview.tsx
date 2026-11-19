import { For, createResource } from "solid-js";
import { getSections } from "~/database/forum.api";
import ForumLayout from "./forumLayout";

const getData = async () => {
  const { data, error } = await getSections();
  if (data) {
    return data;
  }
};

const ForumOverview = () => {
  const [sections] = createResource("", getData);

  return (
    <main>
      <ForumLayout>
        <div class="space-y-4">
          <h1 class="text-2xl font-bold mb-6">Fora</h1>

          <For each={sections()}>
            {(section) => (
              <div class="">
                <a href={`/forum/${section.slug}`} class="block">
                  <h2>{section.name}</h2>
                  <p class="">{section.description}</p>
                  <p class="text-sm mt-2">{section.thread_count} indlæg</p>
                </a>
              </div>
            )}
          </For>
        </div>
      </ForumLayout>
    </main>
  );
};

export default ForumOverview;
