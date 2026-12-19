<script setup lang="ts">
import { DownloadLinks } from "@/constants/routes.ts";
import { usePlatform } from "@/lib/helpers/use-platform.ts";
import { computed, inject } from "vue";
import type { GithubReleasesType } from "@/types/github-releases.type.ts";
import type { GithubReleaseLinkType } from "@/types/github-release-link.type.ts";
import type { TranslationsReferenceType } from "@/types/translations-reference.type.ts";
import { TranslationsContextKey } from "@/constants/application.ts";

const translations = inject<TranslationsReferenceType>(TranslationsContextKey);

const { data } = defineProps<{ "data": GithubReleasesType }>();

const platform = usePlatform();

const sortedDownloadLinks = computed(() => {
  return DownloadLinks.toSorted(
    (a, b) => Number(b.Title === platform.value) - Number(a.Title === platform.value),
  );
});

function getActualLink(input: GithubReleaseLinkType | `https://${string}`): string {
  return input.startsWith("https://") ? input : data.Downloads[input as GithubReleaseLinkType];
}

const recommendedLink = "runtime-setup-msvc-x86";
</script>

<template>
  <div class="mx-auto my-12 max-w-240 flex flex-col gap-4 px-4">
    <template v-if="platform === 'Windows'">
      <p class="select-text text-xl text-white font-semibold sm:text-3xl">
        {{ translations?.Messages?.["pages.downloads.recommended"] }}
      </p>
      <div class="grid cols-1 gap-4 lg:cols-3 sm:cols-2">
        <a
          :href="getActualLink(recommendedLink)"
          :class="[
            'flex flex-nowrap items-center gap-4 text-black',
            'rounded-md animated-accent-background p-4 opacity-100 hover:opacity-80',
            'transition-[background-color,opacity] duration-[2000ms,150ms]',
          ]"
          target="_blank"
        >
          <div class="grid size-16 place-items-center">
            <div class="i-mdi-microsoft-windows size-8" />
          </div>
          <div class="flex flex-col gap-2">
            <p class="select-text text-sm text-neutral-900 leading-none">
              .exe, x86_64
            </p>
            <p class="select-text text-xl font-semibold leading-none">
              Setup MSVC
            </p>
          </div>
        </a>
      </div>
    </template>
    <template v-for="downloads in sortedDownloadLinks" :key="downloads.Title">
      <p class="select-text text-xl text-white font-semibold sm:text-3xl">
        {{ downloads.Title }}
      </p>
      <div class="grid cols-1 gap-4 lg:cols-3 sm:cols-2">
        <a
          v-for="link in downloads.Links"
          :key="link.Link"
          :href="getActualLink(link.Link)"
          :class="[
            'flex flex-nowrap items-center gap-4',
            'rounded-md bg-catppuccin-900 p-4 transition-[opacity,background-color]',
            'hover:bg-catppuccin-800',
          ]"
          target="_blank"
        >
          <div class="grid size-16 place-items-center rounded-md bg-catppuccin-800">
            <div :class="['size-8', link.Icon]" />
          </div>
          <div class="flex flex-col gap-2">
            <p class="select-text text-sm text-gray-300 leading-none">
              {{ link.Extra }}
            </p>
            <p class="select-text text-xl font-semibold leading-none">
              {{ link.Name }}
            </p>
          </div>
        </a>
      </div>
    </template>
  </div>
</template>
