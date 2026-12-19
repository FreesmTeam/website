<script setup lang="ts">
import { ref } from "vue";

const { src, alt, classNames } = defineProps<{
  "src"        : string;
  "alt"        : string;
  "classNames"?: string;
}>();

const sitePath = useSitePath();

const reference = useTemplateRef<HTMLImageElement>("image");
const shown = ref<boolean>(false);

onMounted((): void => {
  if (reference.value?.complete) {
    shown.value = true;
  }
});
</script>

<template>
  <img
    ref="image"
    @load="shown = true"
    loading="lazy"
    :alt="alt"
    :src="sitePath(src)"
    :class="[
      'shrink-0 transition-[opacity] duration-300',
      shown ? 'opacity-100' : 'opacity-0',
      classNames,
    ]"
  />
</template>
