import { Link } from "@solidjs/meta";
import type { ParentComponent } from "solid-js";
import Footer from "./footer";
import Nav from "./nav";

const Layout: ParentComponent = (props) => {
  return (
    <>
      <Link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
      <Link href="https://fonts.googleapis.com/css2?family=Fauna+One&display=swap" rel="stylesheet" type="text/css" />

      <a href="#main-content" class="skip-link">
        Spring til indhold
      </a>
      <div class="page-wrapper">
        <Nav />
        <div id="main-content" class="page-content" tabindex="-1">
          {props.children}
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Layout;
