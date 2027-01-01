/// <reference types="@solidjs/start/env" />

declare module "virtual:search-index" {
  const entries: import("./data/search").SearchEntry[];
  export default entries;
}
