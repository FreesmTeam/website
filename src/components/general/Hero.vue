<script setup lang="ts">
import { usePlatform } from "@/lib/helpers/use-platform.ts";
import { localePath } from "@/constants/locales.ts";
import { computed, inject } from "vue";
import { Routes, Socials } from "@/constants/routes.ts";
import Launcher from "@/components/launcher/Launcher.vue";
import type { TranslationsReferenceType } from "@/types/translations-reference.type.ts";
import { TranslationsContextKey } from "@/constants/application.ts";

const route = useRoute();
const platform = usePlatform();
const icons = { "Windows": "i-mdi-windows", "Linux": "i-mdi-linux", "macOS": "i-mdi-apple" };
const icon = computed(() => (platform.value ? icons[platform.value] : "i-lucide-download"));

const translations = inject<TranslationsReferenceType>(TranslationsContextKey);
</script>

<template>
  <div class="mx-auto max-w-240 flex flex-col gap-8 px-4 pt-12">
    <p
      class="text-right-to-left select-text text-center text-balance text-5xl text-white font-bold transition-[opacity] sm:text-7xl"
      :style="{ 'opacity': platform ? 1 : 0 }"
    >
      <span>{{ translations?.Messages?.["pages.home.hero.title"] }}</span>
      {{ " " }}
      <span class="animated-accent-text transition-[color] duration-2000 ease-linear">
        {{ platform ?? '(^_^)' }}
      </span>
    </p>
    <p class="select-text text-center text-balance text-lg text-gray-400 sm:text-2xl">
      {{ translations?.Messages?.["pages.home.hero.description"] }}
    </p>
    <div class="flex justify-center gap-2">
      <NuxtLink
        :to="localePath(Routes.Downloads.Path, route.meta.locale)"
        class="animated-accent-background flex items-center gap-2 rounded-md px-4 py-2 text-center text-balance text-[18px] text-black font-bold transition-[background-color,opacity] duration-[2000ms,150ms] ease-[linear,in-out] hover:opacity-70"
      >
        <div class="grid min-h-6 min-w-6 place-items-center">
          <div
            :class="['w-6 h-6 transition-[opacity]', icon]"
            :style="{ 'opacity': platform ? 1 : 0 }"
          />
        </div>
        {{ translations?.Messages?.["pages.home.hero.download-now"] }}
      </NuxtLink>
      <a
        target="_blank"
        :href="Socials.Github.Home"
        class="rounded-md bg-transparent px-4 py-2 text-center text-balance text-[18px] text-white font-bold transition-[background-color] hover:bg-[theme(colors.white/.1)]"
      >
        Github
      </a>
    </div>
    <Launcher />
  </div>
</template>
