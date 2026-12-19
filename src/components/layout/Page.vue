<script setup lang="ts">
import Footer from "@/components/layout/Footer.vue";
</script>

<template>
  <div class="page-scroll scroll-gutter-stable-both h-full min-h-0 w-full overflow-x-hidden xle:scroll-pt-20 xle:pt-20">
    <div class="relative mx-auto h-fit max-w-320 w-full">
      <div class="relative z-5 bg-catppuccin-950 p-4">
        <slot />
      </div>
      <Footer />
      <!-- To make footer's corners round even if footer is not fully visible -->
      <div class="absolute bottom-87 left-0 z-5 h-4 w-4 bg-catppuccin-950 sm:bottom-54">
        <div class="h-4 w-4 rounded-tl-md bg-catppuccin-925" />
      </div>
      <div class="absolute bottom-87 right-0 z-5 h-4 w-4 bg-catppuccin-950 sm:bottom-54">
        <div class="h-4 w-4 rounded-tr-md bg-catppuccin-925" />
      </div>
    </div>
  </div>
</template>
