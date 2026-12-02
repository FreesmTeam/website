<script setup lang="ts">
import Page from "@/components/layout/Page.vue";
import { inject } from "vue";
import { TranslationsContextKey } from "@/constants/application.ts";
import DownloadLinks from "@/components/general/DownloadLinks.vue";
import release from "#build/launcher-release.json";
import type { TranslationsReferenceType } from "@/types/translations-reference.type.ts";

const translations = inject<TranslationsReferenceType>(TranslationsContextKey);
</script>

<template>
  <Page>
    <div class="mx-auto max-w-240 flex flex-col gap-8 px-4 pt-12">
      <p class="select-text text-center text-balance text-5xl text-white font-bold sm:text-7xl">
        {{ translations?.Messages?.["pages.downloads.title"] }}
      </p>
      <p class="text-right-to-left select-text text-center text-balance text-lg text-gray-400 sm:text-2xl">
        {{ translations?.Messages?.["pages.downloads.description"]?.replace("%s", release.Name) }}
      </p>
    </div>
    <DownloadLinks :data="release" />
  </Page>
</template>
