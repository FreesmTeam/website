import { fileURLToPath } from "node:url";
import { defineNuxtConfig } from "nuxt/config";
import { localePath, Locales } from "./src/constants/locales.ts";

const Views = {
  "/"                : "Home",
  "/downloads"       : "Downloads",
  "/faq"             : "FAQ",
  "/themes"          : "Themes",
  "/successful-login": "SuccessfulLogin",
} as const;

const PageFile = (name: string): string => (
  fileURLToPath(new URL(`src/pages/${name}.vue`, import.meta.url))
);
const Pages = Locales.flatMap(locale => Object.entries(Views).map(([basePath, view]) => ({
  "name": `${locale}-${view}`,
  "path": localePath(basePath, locale),
  "file": PageFile(view),
  "meta": { locale, basePath },
})));

export default defineNuxtConfig({
  "compatibilityDate": "2025-09-01",
  "srcDir"           : "src/",
  "modules"          : ["@unocss/nuxt"],
  "css"              : ["@unocss/reset/tailwind.css", "~/globals.css"],
  "devtools"         : { "enabled": false },
  "pages"            : true,
  "experimental"     : { "payloadExtraction": false },
  "typescript"       : {
    "tsConfig": {
      "compilerOptions": { "allowImportingTsExtensions": true, "noUncheckedIndexedAccess": false },
    },
  },
  "hooks": {
    "pages:extend"(routes) {
      routes.splice(0, routes.length, ...Pages);

      for (const locale of Locales) {
        routes.push({
          "name": `${locale}-not-found`,
          "path": localePath("/:pathMatch(.*)*", locale),
          "file": PageFile("NotFound"),
          "meta": { locale },
        });
      }
    },
  },
  "nitro": {
    "prerender": {
      "routes": [
        "/feed",
        "/api/badges/telegram",
        ...Pages.map(page => page.path),
      ],
    },
  },
  "app": {
    "baseURL": process.env.BASE_URL,
    "head"   : {
      "bodyAttrs": { "class": "m-0 bg-catppuccin-950 text-white select-none" },
      "meta"     : [
        { "name": "application-name", "content": "Freesm Launcher" },
        { "name": "theme-color", "content": "#cba6f7" },
        { "name": "twitter:card", "content": "summary_large_image" },
        { "property": "og:site_name", "content": "Freesm Launcher" },
        { "property": "og:image", "content": "https://freesmlauncher.org/banner.webp" },
        { "property": "og:type", "content": "website" },
      ],
    },
  },
});
