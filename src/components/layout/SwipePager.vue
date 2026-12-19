<script setup lang="ts">

/*
 * Made by GPT-6.3-Astra, GPT-6.2-Astra, Claude Sonnet 5.5, and GPT-6.2-Sol.
 * Sorry, I was too lazy, and looking at how many fucking mistakes they [GPT-6.2-* and Sonnet] did,
 * I *HIGHLY* doubt I would have been able to implement this correctly in one day by myself
 */
import { useHorizontalPager } from "@/composables/use-horizontal-pager.ts";
import {
  type Component,
  computed,
  onMounted,
  onScopeDispose,
  ref,
  shallowReactive,
  watch,
} from "vue";
import { loadRouteLocation, type RouteLocationNormalizedLoaded } from "vue-router";
import { usePreferredReducedMotion } from "@vueuse/core";
import { Redirects, RoutesArray } from "@/constants/routes.ts";
import { localePath } from "@/constants/locales.ts";
import { useMobileSwipes } from "@/lib/stores/misc/mobile-swipes.ts";

const router = useRouter();
const route = useRoute();
const swipes = useMobileSwipes();
const motion = usePreferredReducedMotion();
const backwards = ref(false);

function pageKey(next: RouteLocationNormalizedLoaded): string {
  // Locale variants render the same view. Keep it mounted when switching languages.
  return String(next.meta.basePath ?? next.path);
}

function destination(side: keyof typeof Redirects, from = route): string {
  const path = from.meta.basePath as keyof typeof Redirects.left;
  const adjacent = Redirects[side][path];

  return adjacent && localePath(adjacent, from.meta.locale);
}

const loaded = shallowReactive((new Map<string, Component>));

onMounted(() => {
  watch([
    router.currentRoute,
    (): boolean => swipes.enabled,
  ],
  async ([next, enabled], _, onCleanup) => {
    let active = true;

    onCleanup(() => {
      active = false;
    });
    if (!enabled) return;
    await Promise.all((["left", "right"] as const).map(async side => {
      const href = destination(side, next);

      if (!href || loaded.has(href)) return;
      try {
        const page = await loadRouteLocation(router.resolve(href));

        const component = page.matched.at(-1)?.components?.default;

        if (active && component) loaded.set(href, component);
      } catch {
        // Navigation can retry a chunk that was unavailable during prefetch.
      }
    }));
  },
  { "immediate": true });
});

const {
  width, target, distance, scrollLocked, handoff,
  down, move, release, click, reset, pageReady,
} = useHorizontalPager({
  "enabled"   : () => swipes.enabled && !!destination("left"),
  destination,
  "canPreview": href => motion.value !== "reduce" && loaded.has(href),
  "navigate"  : async href => {
    const failure = await router.push(href);

    return !failure && router.currentRoute.value.path === href;
  },
});

const preview = computed(() => (target.value ? loaded.get(target.value) : undefined));

const routeIndex = (path: unknown): number => RoutesArray.findIndex(entry => entry.Path === path);

const stopNavigation = router.afterEach((to, from, failure) => {
  if (failure || to.path === from.path || to.path === handoff.value?.href) return;
  reset();
  if (pageKey(to) === pageKey(from)) return;

  backwards.value = routeIndex(to.meta.basePath) < routeIndex(from.meta.basePath);
});

const stopPageFinish = useNuxtApp().hook("page:finish", () => pageReady(route.path));

onScopeDispose(() => {
  stopNavigation();
  stopPageFinish();
  reset();
});
</script>

<template>
  <div
    class="pager"
    :class="{
      'pager-enabled'  : swipes.enabled,
      'pager-backwards': backwards,
      'pager-locked'   : scrollLocked,
    }"
    @pointerdown="down"
    @pointermove="move"
    @pointerup="release($event)"
    @pointercancel="release($event, true)"
    @lostpointercapture.self="release($event, true)"
    @click.capture="click"
  >
    <div
      class="pager-panel"
      :style="{ 'transform': distance ? `translate3d(${distance}px, 0, 0)` : undefined }"
    >
      <NuxtPage
        :page-key="pageKey"
        :transition="{
          'name': 'pager-slide',
          'css' : !handoff,
        }"
      />
    </div>
    <div
      v-if="preview && distance"
      :key="target"
      class="pager-panel pager-preview"
      :style="{ 'transform': `translate3d(${distance - Math.sign(distance) * width}px, 0, 0)` }"
      inert
      aria-hidden="true"
    >
      <component :is="preview" />
    </div>
  </div>
</template>
