// Made by GPT-6.3-Astra
import { type Ref, computed, ref, shallowRef } from "vue";
import { useSpring } from "./use-spring.ts";

interface PagerOptions {
  "enabled"    : () => boolean;
  "destination": (side: "left" | "right") => string | undefined;
  "canPreview" : (href: string) => boolean;
  "navigate"   : (href: string) => Promise<boolean>;
}

interface HorizontalPager {
  "width"       : Ref<number>;
  "target"      : Ref<string | undefined>;
  "distance"    : Ref<number>;
  "scrollLocked": Ref<boolean>;
  "handoff"     : Ref<{ "href": string; "boundary": number } | undefined>;
  "down"        : (event: PointerEvent) => void;
  "move"        : (event: PointerEvent) => void;
  "release"     : (event: PointerEvent, cancelled?: boolean) => void;
  "click"       : (event: MouseEvent) => void;
  "reset"       : () => void;
  "pageReady"   : (path: string) => void;
}

interface Gesture {
  "id"     : number;
  "origin" : number;
  "y"      : number;
  "samples": Array<{ "time": number; "x": number }>;
}

interface Release {
  "velocity" : number;
  "cancelled": boolean;
}

const excluded = "textarea, select, iframe, input:not([type=checkbox], [type=color]), " +
  "[contenteditable=true], [data-no-swipe]";

export function useHorizontalPager(options: PagerOptions): HorizontalPager {
  const spring = useSpring();
  const width = ref(0);
  const offset = ref(0);
  const dragging = ref(false);
  // A new drag can start before Nuxt finishes mounting the previous destination.
  const handoff = shallowRef<{ "href": string; "boundary": number }>();
  let gesture: Gesture | undefined;
  let pendingRelease: Release | undefined;
  let restingPoint = 0;
  let suppressClick = false;

  const scrollLocked = computed(() => dragging.value || offset.value !== 0 || !!handoff.value);
  const target = computed(() => handoff.value?.href ??
    (offset.value ? options.destination(offset.value < 0 ? "left" : "right") : undefined));
  const distance = computed(() => (target.value && options.canPreview(target.value)
    ? handoff.value?.boundary ?? offset.value
    : 0));

  function reset(): void {
    spring.stop();
    gesture = undefined;
    pendingRelease = undefined;
    dragging.value = false;
    offset.value = 0;
    restingPoint = 0;
    handoff.value = undefined;
  }

  function down(event: PointerEvent): void {
    if (!event.isPrimary || gesture) return;
    suppressClick = false;
    if (event.pointerType === "mouse" || !options.enabled()) return;
    if ((event.target as Element).closest(excluded)) return;

    spring.stop();
    pendingRelease = undefined;
    width.value = (event.currentTarget as HTMLElement).getBoundingClientRect().width;
    gesture = {
      "id"     : event.pointerId,
      "origin" : event.clientX - offset.value,
      "y"      : event.clientY,
      "samples": [{ "time": event.timeStamp, "x": event.clientX }],
    };
  }

  function move(event: PointerEvent): void {
    if (!gesture || event.pointerId !== gesture.id) return;
    const { samples, origin, y } = gesture;
    const x = event.clientX;

    if (!dragging.value) {
      const dx = Math.abs(x - samples[0]!.x);
      const dy = Math.abs(event.clientY - y);

      if (Math.max(dx, dy) < 8) return;
      if (dx <= dy) return release(event, true);
      dragging.value = true;
      suppressClick = true;
      (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    }

    samples.push({ "time": event.timeStamp, x });
    while (samples.length > 1 && samples[0]!.time < event.timeStamp - 100) samples.shift();

    offset.value = x - origin;
    if (handoff.value || Math.abs(offset.value) <= width.value) return;
    const boundary = Math.sign(offset.value) * width.value;

    if (distance.value && target.value) void navigate(target.value, boundary);
    else offset.value = boundary;
  }

  function release(event: PointerEvent, cancelled = false): void {
    if (!gesture || event.pointerId !== gesture.id) return;
    const { samples } = gesture;

    gesture = undefined;
    if (!dragging.value) {
      if (!handoff.value && offset.value) settle(restingPoint, 0);

      return;
    }
    dragging.value = false;
    const first = samples[0]!;
    const last = samples.at(-1)!;
    const velocity = event.timeStamp - first.time <= 120 && last.time > first.time
      ? (last.x - first.x) / (last.time - first.time)
      : 0;

    if (handoff.value) pendingRelease = { velocity, cancelled };
    else finishDrag({ velocity, cancelled });
  }

  function finishDrag({ velocity, cancelled }: Release): void {
    const sign = Math.sign(offset.value);
    const commit = Math.abs(velocity) > 0.4
      ? velocity * sign > 0
      : Math.abs(offset.value) > width.value / 2;

    settle(!cancelled && commit ? sign * width.value : 0, cancelled ? 0 : velocity);
  }

  function settle(goal: number, velocity: number): void {
    restingPoint = goal;
    const href = goal ? target.value : undefined;
    const sign = Math.sign(offset.value);
    const finish = (): void => {
      if (href) {
        offset.value = goal;
        void navigate(href, goal);
      } else reset();
    };

    if (!distance.value || goal === offset.value) return finish();
    spring.start(offset.value, goal, velocity, position => {
      offset.value = sign * Math.max(0, Math.min(width.value, sign * position));
    }, finish);
  }

  async function navigate(href: string, boundary: number): Promise<void> {
    const navigation = { href, boundary };

    restingPoint = 0;
    handoff.value = navigation;
    const accepted = await options.navigate(href).catch(() => false);

    if (!accepted && handoff.value === navigation) reset();
  }

  function pageReady(path: string): void {
    const navigation = handoff.value;

    if (!navigation || navigation.href !== path) return;
    // Keep the finger at the same visual position in the newly mounted page.
    offset.value -= navigation.boundary;
    if (gesture) gesture.origin += navigation.boundary;
    handoff.value = undefined;
    if (pendingRelease) {
      const result = pendingRelease;

      pendingRelease = undefined;
      finishDrag(result);
    } else if (!gesture) offset.value = 0;
  }

  function click(event: MouseEvent): void {
    if (!suppressClick || !event.detail) return;
    suppressClick = false;
    event.preventDefault();
    event.stopPropagation();
  }

  return {
    width, target, distance, scrollLocked, handoff,
    down, move, release, click, reset, pageReady,
  };
}
