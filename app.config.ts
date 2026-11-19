import { defineConfig } from "@solidjs/start/config";
//@ts-expect-error
import pkg from "@vinxi/plugin-mdx";
import { dirname, resolve } from "node:path";
import { blogPostsPlugin } from "./build-helpers/blogPostsPlugin";
import remarkFrontmatter from "remark-frontmatter";
import rehypeMdxCodeProps from "rehype-mdx-code-props";
import { mdxPrism } from "./build-helpers/mdxPrism";
import remarkToc from "remark-toc";
import solidSvg from "vite-plugin-solid-svg";
import { fileURLToPath } from "node:url";
import unocssPlugin from "unocss/vite";
import devtools from 'solid-devtools/vite'

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const { default: mdx } = pkg;
export default defineConfig({
  extensions: ["mdx", "md"],
  vite: {
    plugins: [
      devtools({
        /* features options - all disabled by default */
        autoname: true, // e.g. enable autoname
      }),
      mdx.withImports({})({
        remarkPlugins: [remarkFrontmatter, remarkToc],
        rehypePlugins: [rehypeMdxCodeProps, mdxPrism],
        jsx: true,
        jsxImportSource: "solid-js",
        providerImportSource: "solid-mdx",
      }),
      unocssPlugin(),
      blogPostsPlugin(),
      solidSvg({
        /**
         * If true, will export as JSX component if `as` isn't specified.
         *
         * Otherwise will export as url, or as JSX component if '?as=component-solid'
         *
         */
        defaultAsComponent: true,

        svgo: {
          enabled: true, // optional, by default is true
          svgoConfig: {
            plugins: [
              {
                name: "preset-default",
                params: {
                  overrides: {
                    removeViewBox: false,
                  },
                },
              },
            ],
          },
        },
      }),
    ],
    resolve: {
      alias: {
        "@": resolve(__dirname, "./src")
      }
    }
  },
  server: {
    prerender: {
      crawlLinks: true,
    },
  },
});
