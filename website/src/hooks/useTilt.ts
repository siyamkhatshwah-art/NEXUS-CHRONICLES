import { useCallback, useRef, type PointerEvent } from "react";
import { useReducedMotion } from "../lib/motion";

export function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();

  const reset = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
    el.classList.remove("is-tilting", "is-pressed");
  }, []);

  const onPointerMove = useCallback(
    (event: PointerEvent<T>) => {
      const el = ref.current;
      if (!el || reduced || event.pointerType === "touch") return;
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      el.style.setProperty("--mx", `${(x * 100).toFixed(2)}%`);
      el.style.setProperty("--my", `${(y * 100).toFixed(2)}%`);
      el.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
      el.classList.add("is-tilting");
    },
    [reduced],
  );

  const onPointerLeave = useCallback(() => {
    reset();
  }, [reset]);

  const onPointerDown = useCallback((event: PointerEvent<T>) => {
    if (event.pointerType === "touch" || event.pointerType === "pen") {
      ref.current?.classList.add("is-pressed");
    }
  }, []);

  const onPointerUp = useCallback(() => {
    ref.current?.classList.remove("is-pressed");
  }, []);

  return {
    ref,
    onPointerMove,
    onPointerLeave,
    onPointerDown,
    onPointerUp,
    onPointerCancel: onPointerUp,
  };
}
