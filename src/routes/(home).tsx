import MonthGrid from "~/components/blog/month-grid";
import MonthlyBlog from "~/components/blog/monthly-blog";
import PostList from "~/components/blog/post-list";
import { findSeasonalPosts, findSectionPosts, getCurrentSeason, getMonthlyPost } from "~/data/posts";
import LinkArrowSvg from "/src/assets/svg/icon-linkarrow.svg";
import VegestableIllustrationSvg from "/public/images/illustrations/illustration-vegestables.svg";

const seasonHeroes: Record<number, string> = {
  1: "/images/heroes/hero-trimming-trees-and-bushes-with-scissors-5662.jpg",
  2: "/images/heroes/hero-a-garden-with-flowers-with-good-space-between-them-44075.jpg",
  3: "/images/heroes/hero-vegestable-garden-96141.jpg",
  4: "/images/heroes/hero-cosy-communal-garden-in-wintertime-with-bonfire-96141.jpg",
};

const Homepage = () => (
  <main class="home">
    <div class="hero" style={{ "--backgroundImage": `url(${seasonHeroes[getCurrentSeason()]})` }}>
      <div class="container landingpage-grid">
        <div class="wobble-border landingpage-box">
          <div class="section-head">
            <h2>Inspiration</h2>
            <a href="/blog/inspiration">
              Se alle <LinkArrowSvg aria-hidden="true" />
            </a>
          </div>
          <PostList posts={findSeasonalPosts("inspiration").slice(0, 5)} sectionSlug="inspiration" />
        </div>
        <div class="landingpage-month">
          <MonthlyBlog {...getMonthlyPost()} />
          <div class="landingpage-hero-illustration" aria-hidden="true">
            <VegestableIllustrationSvg />
          </div>
        </div>
      </div>
    </div>

    <section class="container home-section">
      <div class="section-head">
        <h2>Året i haven</h2>
        <a href="/blog/aaret-i-haven">
          Se alle <LinkArrowSvg aria-hidden="true" />
        </a>
      </div>
      <MonthGrid />
    </section>

    <section class="container home-section home-vegetables">
      <img src="/images/illustrations/illustration-saladhead.svg" alt="" loading="lazy" />
      <div>
        <h2>Grøntsager</h2>
        <PostList posts={findSectionPosts("groentsager")} sectionSlug="groentsager" class="columns" />
      </div>
    </section>
  </main>
);

export default Homepage;
