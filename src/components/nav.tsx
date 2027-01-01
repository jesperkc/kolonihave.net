import { useLocation } from "@solidjs/router";
import { For } from "solid-js";
import { allSections } from "~/data/sections";
import { BirdHouseIcon24 } from "./icons";
import WobblyLine from "./wobbly-line";

const Nav = () => {
  const location = useLocation();
  const isCurrent = (slug: string) => location.pathname.startsWith(`/blog/${slug}`);

  return (
    <nav class="site-nav" aria-label="Hovedmenu">
      <div class="site-nav-inner">
        <a href="/" class="logo">
          <BirdHouseIcon24 aria-hidden="true" />
          Kolonihave.net
        </a>
        <ul>
          <For each={allSections}>
            {(section) => (
              <li>
                <a href={`/blog/${section.slug}`} aria-current={isCurrent(section.slug) ? "page" : undefined}>
                  {section.title}
                </a>
              </li>
            )}
          </For>
          <li>
            <a href="/soeg" aria-current={location.pathname === "/soeg" ? "page" : undefined}>
              Søg
            </a>
          </li>
        </ul>
      </div>
      <WobblyLine class={"wobbly"} />
    </nav>
  );
};

export default Nav;
