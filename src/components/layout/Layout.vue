<script setup lang="ts">
import Header from "@/components/layout/Header.vue";
import BottomBar from "@/components/layout/BottomBar.vue";
</script>

<template>
  <NuxtLoadingIndicator color="white" :height="4" />
  <Header />
  <BottomBar />
  <slot />
</template>
