<script setup lang="ts">
import { localePath } from "@/constants/locales.ts";
import { useMounted, useVibrate } from "@vueuse/core";
import languages from "#build/locale-info.json";

const route = useRoute();
const mounted = useMounted();
const emit = defineEmits<{ "selected": [] }>();
const { vibrate } = useVibrate({ "pattern": [15] });

function select(): void {
  vibrate();
  emit("selected");
}
</script>

<template>
  <NuxtLink
    v-for="{ Code: locale, Name, Flag } in languages"
    :key="locale"
    :to="{
      path: localePath(String(route.meta.basePath ?? '/'), locale),
      query: mounted ? route.query : undefined,
      hash: mounted ? route.hash : undefined,
    }"
    :lang="locale === 'ua' ? 'uk' : locale"
    @click="select"
    :class="[
      'w-full flex flex-nowrap gap-4 px-4 py-3 text-lg text-nowrap',
      'first:rounded-t-3xl first:rounded-b-md last:rounded-t-md last:rounded-b-3xl rounded-md',
      'bg-catppuccin-800 sm:bg-transparent sm:gap-2 sm:!rounded-md sm:px-2 sm:py-1',
      'transition-[background-color,opacity] hover:bg-catppuccin-600',
      route.meta.locale === locale
        && '!bg-catppuccin-600 sm:!bg-catppuccin-800 sm:hover:bg-catppuccin-800',
    ]"
  >
    <span class="max-sm:shrink-0">{{ Flag }}</span>
    <span class="max-sm:w-full max-sm:text-center">{{ Name }}</span>
  </NuxtLink>
</template>
