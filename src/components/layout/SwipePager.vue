<script setup lang="ts">
/* eslint-disable max-lines */
/*
 * Made by GPT-6.2-Astra, Claude Sonnet 5.5, and GPT-6.2-Sol.
 * Sorry, I was too lazy, and looking at how many fucking mistakes they did,
 * I *HIGHLY* doubt I would have been able to implement this correctly in one day by myself
 */
import {
  computed,
  nextTick,
  onMounted,
  onScopeDispose,
  ref,
  shallowReactive,
  shallowRef,
  useTemplateRef,
  watch,
} from "vue";
import { loadRouteLocation, type RouteLocationNormalizedLoaded } from "vue-router";
import { usePreferredReducedMotion } from "@vueuse/core";
import { Redirects, RoutesArray } from "@/constants/routes.ts";
import { localePath } from "@/constants/locales.ts";
import { useMobileSwipes } from "@/lib/stores/misc/mobile-swipes.ts";

const properties = defineProps<{ "locked"?: boolean }>();
const router = useRouter();
const route = useRoute();
const swipes = useMobileSwipes();
const motion = usePreferredReducedMotion();
const viewport = useTemplateRef<HTMLElement>("viewport");
const scroller = useTemplateRef<HTMLElement>("scroller");
const offset = ref(0);
const width = ref(0);
const handoff = shallowRef<{ "href": string; "boundary": number }>();
const backwards = ref(false);
const resetScrollOnEnter = computed(() => !handoff.value && !router.currentRoute.value.hash);

function pageKey(next: RouteLocationNormalizedLoaded): string {
  // Locale variants render the same view. Keep it mounted when switching languages.
  return String(next.meta.basePath ?? next.path);
}

function destination(side: keyof typeof Redirects, from = route): string {
  const path = from.meta.basePath as keyof typeof Redirects.left;
  const adjacent = Redirects[side][path];

  return adjacent && localePath(adjacent, from.meta.locale);
}

const loaded = shallowReactive((new Map<string, RouteLocationNormalizedLoaded>));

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

        if (active) loaded.set(href, page);
      } catch {
        // Navigation can retry a chunk that was unavailable during prefetch.
      }
    }));
  },
  { "immediate": true });
});

const target = computed(() => handoff.value?.href ??
  (offset.value === 0 ? undefined : destination(offset.value < 0 ? "left" : "right")));
const preview = computed(() => (
  target.value ? loaded.get(target.value)?.matched.at(-1)?.components?.default : undefined
));
const distance = computed(() => (preview.value && motion.value !== "reduce"
  ? (handoff.value?.boundary ?? offset.value)
  : 0));

let pointer: number | null = null;
let startX = 0;
let startY = 0;
let startOffset = 0;
let dragging = false;
let suppressClick = false;
let samples: Array<{ "time": number; "x": number }> = [];
let frame = 0;
let restingPoint = 0;
let pendingRelease: { "velocity": number; "cancelled": boolean } | undefined;

function stopSpring(): void {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
}

function reset(): void {
  stopSpring();
  pointer = null;
  dragging = false;
  offset.value = 0;
  restingPoint = 0;
  pendingRelease = undefined;
  handoff.value = undefined;
}

function down(event: PointerEvent): void {
  if (!event.isPrimary || pointer !== null) return;
  suppressClick = false;
  if (
    event.pointerType === "mouse" ||
    !swipes.enabled || properties.locked || !destination("left")
  ) {
    return;
  }

  if ((event.target as Element).closest(
    "textarea, select, iframe, input:not([type=checkbox], [type=color]), " +
    "[contenteditable=true], [data-no-swipe]",
  )) return;
  stopSpring();
  pendingRelease = undefined;
  pointer = event.pointerId;
  width.value = viewport.value!.getBoundingClientRect().width;
  startX = event.clientX;
  startY = event.clientY;
  startOffset = offset.value;
  samples = [{ "time": event.timeStamp, "x": startX }];
}

function move(event: PointerEvent): void {
  if (event.pointerId !== pointer) return;
  const dx = event.clientX - startX;
  const dy = event.clientY - startY;

  if (!dragging) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
    if (Math.abs(dx) <= Math.abs(dy)) {
      release(event, true);

      return;
    }
    dragging = true;
    suppressClick = true;
    // Taking capture from the touched element emits lostpointercapture on that child.
    viewport.value?.setPointerCapture(event.pointerId);
  }
  const nextOffset = startOffset + dx;
  const boundary = Math.sign(nextOffset) * width.value;

  if (handoff.value || Math.abs(nextOffset) <= width.value) {
    offset.value = nextOffset;
  } else {
    offset.value = boundary;
    if (preview.value && target.value && motion.value !== "reduce") {
      // Continue across the page boundary if a second drag catches the spring.
      offset.value = nextOffset;
      void navigate(target.value, boundary);
    }
  }

  samples.push({ "time": event.timeStamp, "x": event.clientX });
  while (samples.length > 1 && samples[0]!.time < event.timeStamp - 100) samples.shift();
}

async function navigate(href: string, boundary: number): Promise<void> {
  const navigation = { href, boundary };

  restingPoint = 0;
  handoff.value = navigation;
  try {
    const failure = await router.push(href);

    if (handoff.value === navigation && (failure || router.currentRoute.value.path !== href)) {
      reset();
    }
  } catch {
    if (handoff.value === navigation) reset();
  }
}

function release(event: PointerEvent, cancelled = false): void {
  if (event.pointerId !== pointer) return;
  pointer = null;
  if (!dragging) {
    if (!handoff.value && offset.value) settle(restingPoint, 0);

    return;
  }
  dragging = false;
  const first = samples[0]!;
  const last = samples.at(-1)!;
  const velocity = event.timeStamp - first.time <= 120 && last.time > first.time
    ? (last.x - first.x) / (last.time - first.time)
    : 0;

  if (handoff.value) {
    pendingRelease = { velocity, cancelled };
  } else {
    finishDrag(velocity, cancelled);
  }
}

function finishDrag(velocity: number, cancelled: boolean): void {
  const sign = Math.sign(offset.value);
  const passedThreshold = Math.abs(velocity) > 0.4
    ? velocity * sign > 0
    : Math.abs(offset.value) > width.value / 2;

  settle(!cancelled && passedThreshold ? sign * width.value : 0, cancelled ? 0 : velocity);
}

function settle(goal: number, velocity: number): void {
  restingPoint = goal;
  const href = goal ? destination(goal < 0 ? "left" : "right") : undefined;
  const sign = Math.sign(offset.value);
  const finish = (): void => {
    if (href) {
      offset.value = goal;
      void navigate(href, goal);
    } else {
      reset();
    }
  };

  if (!distance.value || goal === offset.value) {
    finish();

    return;
  }

  // Exact critically damped spring with release velocity in pixels per second.
  const displacement = offset.value - goal;
  const damping = 26;
  const initialTime = performance.now();
  const tick = (now: number): void => {
    const t = (now - initialTime) / 1000;
    const delta = (
      (displacement + (
        ((velocity * 1000) + (damping * displacement)) * t
      ))
    ) * Math.exp(-damping * t);

    if (Math.abs(delta) < 0.5 || delta * displacement <= 0) {
      frame = 0;
      finish();

      return;
    }
    offset.value = sign * Math.max(0, Math.min(width.value, sign * (goal + delta)));
    frame = requestAnimationFrame(tick);
  };

  frame = requestAnimationFrame(tick);
}

function click(event: MouseEvent): void {
  if (!suppressClick || !event.detail) return;
  suppressClick = false;
  event.preventDefault();
  event.stopPropagation();
}

const routeIndex = (path: unknown): number => RoutesArray.findIndex(entry => entry.Path === path);

function preserveScrollPosition(): void {
  const panel = scroller.value;

  if (!panel) return;
  panel.style.overflowAnchor = "none";
  void nextTick(() => {
    // Measure the translated layout before the browser chooses a new scroll anchor.
    void panel.scrollTop;
    panel.style.overflowAnchor = "";
  });
}

const stopNavigation = router.afterEach((to, from, failure) => {
  if (failure || to.path === from.path || to.path === handoff.value?.href) return;
  reset();
  if (pageKey(to) === pageKey(from)) {
    preserveScrollPosition();

    return;
  }
  backwards.value = routeIndex(to.meta.basePath) < routeIndex(from.meta.basePath);
});

function scrollBeforeEnter(): void {
  if (resetScrollOnEnter.value) scroller.value?.scrollTo({ "top": 0, "behavior": "instant" });
}

const stopPageFinish = useNuxtApp().hook("page:finish", () => {
  const navigation = handoff.value;

  if (!navigation || route.path !== navigation.href) return;
  // Keep the preview in place until Nuxt has mounted the destination behind it.
  scroller.value?.scrollTo({ "top": 0, "behavior": "instant" });
  // Measure the rest of the same drag from the newly active page.
  offset.value -= navigation.boundary;
  startOffset -= navigation.boundary;
  handoff.value = undefined;
  if (pendingRelease) {
    const { velocity, cancelled } = pendingRelease;

    pendingRelease = undefined;
    finishDrag(velocity, cancelled);
  } else if (pointer === null) {
    offset.value = 0;
  }
});

onScopeDispose(() => {
  stopNavigation();
  stopPageFinish();
  reset();
});
</script>

<template>
  <div
    ref="viewport"
    class="pager"
    :class="{ 'pager-enabled': swipes.enabled, 'pager-backwards': backwards }"
    @pointerdown="down"
    @pointermove="move"
    @pointerup="release($event)"
    @pointercancel="release($event, true)"
    @lostpointercapture.self="release($event, true)"
    @click.capture="click"
  >
    <div
      id="__scroll-target__workaround"
      ref="scroller"
      class="pager-panel scroll-gutter-stable-both xle:pt-20"
      :style="{
        transform: distance ? `translate3d(${distance}px, 0, 0)` : undefined,
        overflowY: locked ? 'hidden' : undefined,
      }"
    >
      <NuxtPage
        :page-key="pageKey"
        :transition="{
          name: 'pager-slide',
          css: !handoff,
          mode: resetScrollOnEnter ? 'out-in' : undefined,
          onBeforeEnter: scrollBeforeEnter,
        }"
      />
    </div>
    <div
      v-if="preview && distance"
      :key="target"
      class="pager-panel pager-preview scroll-gutter-stable-both xle:pt-20"
      :style="{ transform: `translate3d(${distance - Math.sign(distance) * width}px, 0, 0)` }"
      inert
      aria-hidden="true"
    >
      <component :is="preview" />
    </div>
  </div>
</template>
