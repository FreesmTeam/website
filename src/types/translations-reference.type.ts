import type { Ref } from "vue";
import type { TranslationsType } from "@/types/translations.type.ts";

export type TranslationsReferenceType = Readonly<Ref<TranslationsType | undefined>>;
