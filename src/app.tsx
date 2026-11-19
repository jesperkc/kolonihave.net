import { Route, Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { createSignal, onCleanup, onMount, Suspense } from "solid-js";
import "virtual:uno.css";
import "./app.scss";
import { MetaProvider, Title } from "@solidjs/meta";
import BlogSection from "./components/blog/blog-section";
import Layout from "./components/layout";
import ProfilePage from "./components/profile/profile";
import ForumOverview from "./components/forum/overview";
import ForumSection from "./components/forum/section";
import ForumThread from "./components/forum/thread";
import LoginPage from "./components/login";
import LogoutPage from "./components/logout";

export default function App() {
  onMount(() => {
    const listener = (e: KeyboardEvent) => {
      if (e.metaKey && e.key.toLowerCase() === "k") {
        e.preventDefault(); // Prevent the default action (optional)
        document.body.classList.toggle("debug");
      }
    };
    window.addEventListener("keydown", listener);
    onCleanup(() => {
      window.removeEventListener("keydown", listener);
    });
  });

  return (
    <MetaProvider>
      <Title>Kolonihave.net</Title>
      <Router
        root={(props) => {
          return (
            <Layout>
              <Suspense>{props.children}</Suspense>
            </Layout>
          );
        }}
      >
        <Route path={"/blog"} component={BlogSection} />
        <Route path={"/blog/:section"} component={BlogSection} />
        <Route path={"/profil"} component={ProfilePage} />
        <Route path="/forum" component={ForumOverview} />
        <Route path="/forum/:section" component={ForumSection} />
        <Route path="/forum/:section/:thread" component={ForumThread} />
        <Route path={"/login"} component={LoginPage} />
        <Route path={"/logout"} component={LogoutPage} />
        <FileRoutes />
      </Router>
    </MetaProvider>
  );
}
