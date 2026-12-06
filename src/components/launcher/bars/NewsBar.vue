<script setup lang="ts">
import { inject } from "vue";
import type { TranslationsReferenceType } from "@/types/translations-reference.type.ts";
import { TranslationsContextKey } from "@/constants/application.ts";

const translations = inject<TranslationsReferenceType>(TranslationsContextKey);
</script>

<template>
  <div class="min-h-10 w-full flex items-stretch gap-2 bg-[#09090e] p-[10px] text-[10px] text-[#cdd6f4] sm:text-[13px]">
    <div class="animated-accent-background w-[5px] shrink-0 cursor-move rounded-full transition-[background-color] duration-2000 ease-linear" />
    <div class="min-w-0 flex flex-1 items-center gap-1 rounded-md px-1 transition-[background-color] hover:bg-[#1a1723]">
      <div class="i-fluent-news-16-regular w-4 shrink-0" />
      <p class="break-anywhere">
        {{ translations?.Messages?.["launcher.website-in-vue"] }}
      </p>
    </div>
    <div class="min-w-0 flex items-center gap-1 rounded-md px-1 transition-[background-color] hover:bg-[#1a1723]">
      <div class="i-fluent-news-16-regular w-4 shrink-0" />
      <p class="break-anywhere sm:min-w-20">
        {{ translations?.Messages?.["launcher.more-news"] }}
      </p>
    </div>
  </div>
</template>
