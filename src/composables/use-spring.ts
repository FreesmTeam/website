// Made by GPT-6.3-Astra
import { onScopeDispose } from "vue";

interface Spring {
  "start": (from: number, to: number, velocity: number,
    update: (position: number) => void, finish: () => void) => void;
  "stop": () => void;
}

export function useSpring(): Spring {
  let frame: number | undefined;

  function stop(): void {
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
  }

  function start(
    from: number, to: number, velocity: number,
    update: (position: number) => void, finish: () => void,
  ): void {
    stop();
    const startTime = performance.now();
    const displacement = from - to;
    const damping = 26;
    // Critically damped spring. Pointer velocity arrives in pixels per millisecond.
    const slope = (velocity * 1000) + (damping * displacement);

    function tick(now: number): void {
      const t = Math.max(0, now - startTime) / 1000;
      const delta = (displacement + (slope * t)) * Math.exp(-damping * t);

      if (Math.abs(delta) < 0.5 || delta * displacement <= 0) {
        frame = undefined;
        update(to);
        finish();

        return;
      }
      update(to + delta);
      frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
  }

  onScopeDispose(stop);

  return { start, stop };
}
