import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import matter from "gray-matter";
import type { Plugin } from "vite";

const virtualId = "virtual:search-index";
const resolvedId = `\0${virtualId}`;

const sections = ["aaret-i-haven", "inspiration", "groentsager"];

/** Markdown/MDX to plain text, one block per line. */
const plainText = (source: string): string =>
  source
    .replace(/^(import|export)\s.*$/gm, "")
    .replace(/<!--[\s\S]*?-->|\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/<\/?[A-Za-z][^>]*>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*\|?[\s:|-]*-{3,}[\s:|-]*$/gm, "")
    .replace(/^[ \t]*(#{1,6}|>|[-*+]|\d+\.)[ \t]+/gm, "")
    .replace(/[*_`]+/g, "")
    .replace(/[ \t]*\|[ \t]*/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/ ?\n\s*/g, "\n")
    .trim();

const readEntries = (plugin: { addWatchFile: (file: string) => void }) =>
  sections.flatMap((section) => {
    const folder = resolve("src/routes/blog", section);
    return readdirSync(folder)
      .filter((file) => file.endsWith(".mdx"))
      .sort()
      .map((file) => {
        const path = resolve(folder, file);
        plugin.addWatchFile(path);
        const { data, content } = matter(readFileSync(path, "utf-8"));
        return {
          section,
          slug: file.replace(".mdx", ""),
          title: String(data.title ?? ""),
          desc: String(data.desc ?? ""),
          text: plainText(content),
        };
      });
  });

/** Exposes the text of all blog posts as `virtual:search-index`. */
export const searchIndexPlugin = (): Plugin => ({
  name: "search-index",
  resolveId: (id) => (id === virtualId ? resolvedId : undefined),
  load(id) {
    if (id === resolvedId) return `export default ${JSON.stringify(readEntries(this))};`;
  },
});
