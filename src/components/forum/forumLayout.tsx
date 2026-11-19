import { useNavigate, useParams } from "@solidjs/router";
import { Accessor, createEffect, createMemo, createResource, createSignal, For, JSXElement } from "solid-js";
import { getSections } from "~/database/forum.api";
import { NewThreadModal } from "./newThreadModal";
import { Thread } from "~/types";
import ForumContextProvider, { useForum } from "~/context/forumContext";
import { useAuth } from "~/context/authContext";
import Breadcrumbs, { TBreadcrumb } from "../breadcrumbs";

const getData = async () => {
  const { data, error } = await getSections();
  if (data) {
    return data;
  }
};

interface LayoutProps {
  breadcrumbs: Accessor<TBreadcrumb[]>;
  children: JSXElement;
}

const ForumLayout = ({ breadcrumbs, children }: LayoutProps) => {
  const [needsUpdate, setNeedsUpdate] = createSignal(false);

  createEffect(() => {
    if (needsUpdate()) {
      // Perform layout updates here
      console.log("Layout is updating...");
      setNeedsUpdate(false);
    }
  });

  const { user, logout, isLoading } = useAuth();

  const params = useParams<{ section: string }>();
  const [sections] = createResource("", getData);
  const navigate = useNavigate();

  const handleThreadCreated = (newThread: Thread) => {
    // setThreads([newThread, ...threads()]);
    navigate(`/forum/${params.section}/${newThread.slug}`);
    // setDataShouldRefresh(new Date().getTime());
  };

  const sectionName = createMemo(() => {
    const currentSection = sections()?.filter((s) => s.slug === params.section);
    return currentSection?.length ? currentSection[0]?.name : null;
  });
  const sectionId = createMemo(() => {
    const currentSection = sections()?.filter((s) => s.slug === params.section);
    return currentSection?.length ? currentSection[0]?.id : null;
  });

  return (
    <ForumContextProvider>
      {breadcrumbs && <Breadcrumbs crumbs={breadcrumbs} />}
      <div class="flex forum-layout">
        <div class="forum-layout-nav">
          <h5>Fora</h5>
          <br />
          <ul>
            <For each={sections()}>
              {(section) => (
                <li>
                  <a href={`/forum/${section.slug}`}>{section.name}</a>
                </li>
              )}
            </For>
          </ul>
          <br />
          {user() && sectionId() && sectionName() && (
            <NewThreadModal sectionId={sectionId()!} section={sectionName()!} onThreadCreated={handleThreadCreated} />
          )}
          {isLoading() === false && user() === null && <a href="/login">Log ind</a>}
        </div>
        <div>{children}</div>
      </div>
    </ForumContextProvider>
  );
};

export default ForumLayout;
