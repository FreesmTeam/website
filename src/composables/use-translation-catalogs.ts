import type { LocaleType } from "@/types/locale.type.ts";
import type { TranslationsType } from "@/types/translations.type.ts";

export function useTranslationCatalogs(): Ref<Partial<Record<LocaleType, TranslationsType>>> {
  return useState<Partial<Record<LocaleType, TranslationsType>>>(
    "translation-catalogs",
    () => ({}),
  );
}
