import { A, RouteSectionProps } from "@solidjs/router";
import { For, type ParentComponent } from "solid-js";
// import { TextHoverJump } from "./TextHoverJump";
import { clientOnly } from "@solidjs/start";
import Nav from "./nav";
import { Link, Meta } from "@solidjs/meta";
import AuthContextProvider from "~/context/authContext";
import ForumContextProvider from "~/context/forumContext";

import { da } from "date-fns/locale";
import { setDefaultOptions } from "date-fns";

setDefaultOptions({
  locale: da,
});

const DarkModeToggle = clientOnly(() =>
  import("./DarkModeToggle").then((r) => ({
    default: r.DarkModeToggle,
  }))
);

const Layout = (props: any) => {
  return (
    <ForumContextProvider>
      <AuthContextProvider>
        <a href="#main-content" class="sr-only">
          Skip to main content
        </a>
        <div class="page-wrapper">
          {/* <DarkModeToggle /> */}
          <Nav user={null} />
          {props.children}
        </div>
      </AuthContextProvider>
    </ForumContextProvider>
  );
};

export default Layout;
