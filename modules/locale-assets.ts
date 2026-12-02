import { readFile } from "node:fs/promises";
import path from "node:path";
import { addTemplate, defineNuxtModule } from "nuxt/kit";
import { LocaleCatalogPath, Locales } from "~/constants/locales.ts";
import type { TranslationsType } from "~/types/translations.type.ts";

export default defineNuxtModule({
  async setup(_, nuxt) {
    const source = path.resolve(nuxt.options.srcDir, "locales");
    const localeInfo = await Promise.all(Locales.map(async code => {
      const contents = await readFile(path.resolve(source, `${code}.json`), "utf8");
      const { Info } = JSON.parse(contents) as TranslationsType;

      return { ...Info, "Code": code };
    }));

    addTemplate({
      "filename"   : "locale-info.json",
      "getContents": () => JSON.stringify(localeInfo),
      "write"      : true,
    });

    nuxt.options.nitro.serverAssets ??= [];
    nuxt.options.nitro.serverAssets.push(
      { "baseName": "locales", "dir": source, "pattern": "*.json" },
    );
    nuxt.hook("prerender:routes", ({ routes }) => {
      for (const locale of Locales) routes.add(`${LocaleCatalogPath}/${locale}.json`);
    });
  },
});
