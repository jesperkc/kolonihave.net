import { For } from "solid-js";
import { getCurrentSeason } from "~/data/posts";
import { allSections } from "~/data/sections";

const seasonIllustrations: Record<number, string> = {
  1: "/images/illustrations/illustration-flowers-bees.svg",
  2: "/images/illustrations/illustration-tomatopot.svg",
  3: "/images/illustrations/colored-illustration-leafs.svg",
  4: "/images/illustrations/color-illustration-xmastree.svg",
};

const Footer = () => (
  <footer class="site-footer">
    <div class="container">
      <a href="/" class="logo">
        Kolonihave.net
      </a>
      <ul>
        <For each={allSections}>
          {(section) => (
            <li>
              <a href={`/blog/${section.slug}`}>{section.title}</a>
            </li>
          )}
        </For>
      </ul>
    </div>
    <img src={seasonIllustrations[getCurrentSeason()]} alt="" loading="lazy" />
  </footer>
);

export default Footer;
