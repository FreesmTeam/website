<script setup lang="ts">

/*
 * Made by GPT-6.3-Astra, GPT-6.2-Astra, Claude Sonnet 5.5, and GPT-6.2-Sol with my assistance.
 * Sorry, I was too lazy, and looking at how many fucking mistakes they [GPT-6.2-* and Sonnet] did,
 * I *HIGHLY* doubt I would have been able to implement this correctly in one day by myself
 *
 * ---
 *
 * Basically, when swiping is enabled, all four pages mount immediately (i.e., their bundles
 * are fetched, and then Vue renders them) to prevent heavy GC churn and computationally expensive
 * remounting, document reflows, and re-rendering when navigating the pages via swipes,
 * making the swiping itself smooth even on low-end devices
 */
import { useHorizontalPager } from "@/composables/use-horizontal-pager.ts";
import {
  type Component,
  computed,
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
// Nuxt's useRoute updates after page:finish. Switch panels when the router commits.
const route = router.currentRoute;
const swipes = useMobileSwipes();
const motion = usePreferredReducedMotion();
const backwards = ref(false);

function pageKey(next: RouteLocationNormalizedLoaded): string {
  // Locale variants render the same view. Keep it mounted when switching languages.
  return String(next.meta.basePath ?? next.path);
}

const current = computed(() => pageKey(route.value));
const enabled = computed(() => swipes.enabled &&
  RoutesArray.some(entry => entry.Path === route.value.meta.basePath));
const loaded = shallowReactive((new Map<string, Component>));
const leaving = ref<string>();

function remember(page: RouteLocationNormalizedLoaded): void {
  const component = page.matched.at(-1)?.components?.default;

  if (component) loaded.set(pageKey(page), component);
}

const {
  width, target, distance, scrollLocked,
  down, move, release, click, reset, commitSwipe,
} = useHorizontalPager({
  "enabled"    : () => enabled.value,
  "destination": side => Redirects[side][current.value as keyof typeof Redirects.left],
  "canPreview" : path => motion.value !== "reduce" && loaded.has(path),
  "navigate"   : async path => {
    const href = localePath(path, route.value.meta.locale);
    const failure = await router.push(href);

    return !failure && route.value.path === href;
  },
});

watch(enabled, active => {
  reset();
  leaving.value = undefined;
  if (!active) return;
  remember(route.value);
  for (const { Path } of RoutesArray) {
    if (loaded.has(Path)) continue;
    const href = localePath(Path, route.value.meta.locale);

    // A failed preload can still be retried by normal router navigation.
    void loadRouteLocation(router.resolve(href))
      .then(remember)
      .catch(() => {});
  }
}, { "immediate": true });

// A drag takes over from any link or history transition.
watch([scrollLocked, motion], () => {
  leaving.value = undefined;
});

function finishTransition(event: AnimationEvent): void {
  if (event.animationName === "pager-enter") leaving.value = undefined;
}

function panelTransform(path: string): string | undefined {
  if (!distance.value) return;
  if (path === current.value) return `translate3d(${distance.value}px, 0, 0)`;
  if (path === target.value) {
    const position = distance.value - (Math.sign(distance.value) * width.value);

    return `translate3d(${position}px, 0, 0)`;
  }
}

const routeIndex = (path: unknown): number => RoutesArray.findIndex(entry => entry.Path === path);

const stopNavigation = router.afterEach((to, from, failure) => {
  if (failure || to.path === from.path) return;
  if (enabled.value) remember(to);
  if (commitSwipe(pageKey(to))) return;
  reset();
  if (pageKey(to) === pageKey(from)) return;

  backwards.value = routeIndex(to.meta.basePath) < routeIndex(from.meta.basePath);
  if (enabled.value && motion.value !== "reduce") leaving.value = pageKey(from);
});

onScopeDispose(() => {
  stopNavigation();
  reset();
});
</script>

<template>
  <div
    class="pager"
    :class="{
      'pager-enabled'  : enabled,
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
    <div v-if="!enabled" class="pager-panel">
      <NuxtPage :page-key="pageKey" :transition="{ 'name': 'pager-slide' }" />
    </div>
    <template v-else>
      <!-- Let Nuxt sync useRoute and finish loading without duplicating the active panel. -->
      <NuxtPage :page-key="pageKey"><span hidden /></NuxtPage>
      <div
        v-for="[path, component] in loaded"
        :key="path"
        @animationend.self="finishTransition"
        class="pager-panel"
        :class="{
          'pager-preview': distance && path === target,
          'pager-slide-enter-active': leaving && path === current,
          'pager-slide-leave-active': path === leaving,
        }"
        :style="{ 'transform': panelTransform(path) }"
        :inert="path !== current"
        :aria-hidden="path !== current"
      >
        <component :is="component" />
      </div>
    </template>
  </div>
</template>
