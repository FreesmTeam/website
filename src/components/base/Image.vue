<script setup lang="ts">
const { src, alt, classNames } = defineProps<{
  "src"        : string;
  "alt"        : string;
  "classNames"?: string;
}>();
</script>

<template>
  <img
    loading="lazy"
    :alt="alt"
    :src="src"
    :class="[
      'shrink-0 transition-[opacity] duration-300',
      classNames,
    ]"
  />
</template>