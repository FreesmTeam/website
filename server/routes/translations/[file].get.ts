import { Locales } from "../../../src/constants/locales";
import type { TranslationsType } from "../../../src/types/translations.type";

export default defineEventHandler(async event => {
  const file = getRouterParam(event, "file");
  const locale = Locales.find(code => file === `${code}.json`);

  if (!locale) throw createError({ "statusCode": 404 });

  const catalog = await useStorage("assets:locales").getItem<TranslationsType>(`${locale}.json`);

  if (!catalog) throw createError({
    "statusCode"   : 500,
    "statusMessage": `Missing locale catalog for ${locale}`,
  });

  return { ...catalog, "Info": { ...catalog.Info, "Code": locale } };
});
