import type { PointerEvent } from "react";

/**
 * Tilts a card toward the cursor. Purely decorative, so it is applied
 * imperatively rather than through state — no re-render per pointer move.
 */
export function tiltHandlers<T extends HTMLElement>() {
  return {
    onPointerMove: (event: PointerEvent<T>) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const card = event.currentTarget;
      const rect = card.getBoundingClientRect();
      const rx = -((event.clientY - rect.top) / rect.height - 0.5) * 4.5;
      const ry = ((event.clientX - rect.left) / rect.width - 0.5) * 4.5;
      card.style.transform = `translateY(-6px) perspective(750px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    },
    onPointerLeave: (event: PointerEvent<T>) => {
      event.currentTarget.style.transform = "";
    },
  };
}
