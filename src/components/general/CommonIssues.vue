<script setup lang="ts">
import { FreesmIssues, TranslationsContextKey } from "@/constants/application.ts";
import { inject, onMounted, ref } from "vue";
import Image from "@/components/base/Image.vue";
import type { TranslationsReferenceType } from "@/types/translations-reference.type.ts";

const translations = inject<TranslationsReferenceType>(TranslationsContextKey);

const maximized = ref<{
  "Link" : string;
  "Text" : string;
  "Ratio": number;
} | undefined>(undefined);

const reference = useTemplateRef<HTMLElement>("issues");

function extractID(input: string): string {
  // 'pages.faq.issues.{issue}.title'
  const parts: Array<string> = input.split(".");

  // Remove the 'title' part
  parts.pop();

  // Return the '{issue}' part
  return parts.pop() ?? "unknown";
}

function scrollIntoSection(): void {
  const hash: string = location.hash.slice(1);

  if (!hash || !reference.value) return;

  const id: string = `#${CSS.escape(hash)}`;

  reference.value.querySelector<HTMLElement>(id)?.scrollIntoView?.({ "block": "start" });
}

onMounted(scrollIntoSection);
</script>

<template>
  <div ref="issues" class="mx-auto my-12 max-w-240 flex flex-col gap-4 px-4">
    <template v-for="issue in FreesmIssues" :key="issue.Name">
      <a
        :id="extractID(issue.Name)"
        :href="`#${extractID(issue.Name)}`"
        class="relative select-text text-xl text-white font-semibold before:absolute sm:text-3xl before:text-gray-300 before:opacity-0 before:transition-[opacity] before:content-['#'] before:-left-8 hover:before:opacity-100"
      >
        {{ translations?.Messages?.[issue.Name] }}
      </a>
      <div
        v-if="issue.Images.length > 0"
        class="grid cols-1 gap-4 sm:cols-2"
      >
        <Image
          @click="maximized = image"
          v-for="image in issue.Images"
          :key="image.Text"
          :src="image.Link"
          :alt="image.Text"
          :style="{ 'aspectRatio': image.Ratio }"
          class-names="h-full object-cover rounded-md cursor-zoom-in !transition-[opacity,filter] hover:brightness-70"
        />
      </div>
      <div
        v-html="translations?.Messages?.[issue.Description]"
        class="select-text whitespace-pre-wrap pb-4 text-justify text-gray-300 sm:text-lg"
      ></div>
    </template>
    <Teleport to="#teleports">
      <div
        @click="maximized = undefined"
        v-if="maximized !== undefined"
        class="fixed bottom-0 left-0 right-0 top-0 z-60000 flex justify-center overflow-x-hidden overflow-y-auto bg-[theme(colors.black/.7)] lg:px-[16%]"
      >
        <Image
          class-names="my-auto select-none h-auto w-full cursor-zoom-out"
          :src="maximized?.Link"
          :alt="maximized?.Text"
          :style="{ 'aspectRatio': maximized?.Ratio }"
        />
      </div>
    </Teleport>
  </div>
</template>
