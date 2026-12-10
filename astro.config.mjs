// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://gxstavo-dev.github.io",
  base: process.env.NODE_ENV === "production" ? "/WoopWebsite" : "/",
});
