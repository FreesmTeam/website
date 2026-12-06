import { LocaleCatalogPath, resolveLocale } from "@/constants/locales.ts";
import type { TranslationsType } from "@/types/translations.type.ts";

export default defineNuxtRouteMiddleware(async to => {
  const locale   = resolveLocale(to.meta.locale);
  const catalogs = useTranslationCatalogs();

  if (!catalogs.value[locale]) {
    const { baseURL } = useRuntimeConfig().app;

    catalogs.value[locale] = await $fetch<TranslationsType>(`${LocaleCatalogPath}/${locale}.json`, {
      baseURL,
    });
  }
});
