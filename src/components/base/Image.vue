<script setup lang="ts">
const { src, alt, classNames } = defineProps<{
  "src"        : string;
  "alt"        : string;
  "classNames"?: string;
}>();

const sitePath = useSitePath();
</script>

<template>
  <img
    loading="lazy"
    :alt="alt"
    :src="sitePath(src)"
    :class="[
      'shrink-0 transition-[opacity] duration-300',
      classNames,
    ]"
  />
</template>
