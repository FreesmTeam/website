<script setup lang="ts">
import { inject } from "vue";
import Page from "@/components/layout/Page.vue";
import { localePath } from "@/constants/locales.ts";
import type { TranslationsReferenceType } from "@/types/translations-reference.type.ts";
import { TranslationsContextKey } from "@/constants/application.ts";

const route = useRoute();
const translations = inject<TranslationsReferenceType>(TranslationsContextKey);
</script>

<template>
  <Page>
    <div class="mx-auto max-w-225 min-h-[calc(100vh-112px)] w-full flex flex-col items-center justify-center gap-2 px-4 text-center text-balance text-white sm:px-6">
      <p class="animated-accent-text select-text pb-2 text-6xl font-black transition-[color] duration-2000 ease-linear sm:pb-4 sm:text-9xl">
        {{ translations?.Messages?.["pages.not-found.title"] }}
      </p>
      <p class="select-text text-xl font-bold sm:text-3xl">
        {{ translations?.Messages?.["pages.not-found.subtitle"] }}
      </p>
      <p class="select-text text-sm sm:text-lg">
        {{ translations?.Messages?.["pages.not-found.description"] }}
      </p>
      <NuxtLink :to="localePath('/', route.meta.locale)" class="animated-accent-background mt-2 rounded-md px-2 py-1 text-sm text-black font-bold transition-[background-color,opacity] duration-[2000ms,150ms] ease-[linear,in-out] sm:mt-4 sm:px-4 sm:py-2 sm:text-xl hover:opacity-70">
        {{ translations?.Messages?.["pages.not-found.go-to-home"] }}
      </NuxtLink>
    </div>
  </Page>
</template>
