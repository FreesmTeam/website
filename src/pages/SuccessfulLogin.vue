<script setup lang="ts">
import { inject } from "vue";
import type { TranslationsReferenceType } from "@/types/translations-reference.type.ts";
import { TranslationsContextKey } from "@/constants/application.ts";
import Page from "@/components/layout/Page.vue";
import Image from "~/components/base/Image.vue";

const translations = inject<TranslationsReferenceType>(TranslationsContextKey);
</script>

<template>
  <Page>
    <div class="mx-auto max-w-225 min-h-[calc(100vh-112px)] w-full flex flex-col items-center justify-center gap-2 px-4 text-center text-balance text-white sm:px-6">
      <p class="animated-accent-text select-text pb-2 text-6xl font-black transition-[color] duration-2000 ease-linear sm:pb-4 sm:text-9xl">
        {{ translations?.Messages?.["pages.successful-login.title"] }}
      </p>
      <p class="select-text text-xl sm:text-3xl">
        {{ translations?.Messages?.["pages.successful-login.description"] }}
      </p>
      <Image
        class-names="mt-16 h-80 w-auto"
        src="/maxwell-christmas.gif"
        alt=""
      />
    </div>
  </Page>
</template>
