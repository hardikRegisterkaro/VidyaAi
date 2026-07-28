"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Blueprint grid pitch, in px. The cell overlay and both grid layers share it.
 * Finer than the source design's 96px — it reads as texture rather than as a
 * set of boxes competing with the headline.
 */
export const CELL = 68;

const GRID_LINES = (color: string) =>
  `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`;

/**
 * Cursor-reactive blueprint backdrop for the navy panels.
 *
 * Renders four stacked layers inside a single clipped wrapper — a faint static
 * grid, a brighter grid revealed through a mask that follows the pointer, a
 * soft spotlight, and a sheet of individually lit cells. Pointer listeners are
 * attached to `containerRef` (the section itself) so the whole panel is
 * reactive, not just the decoration layer.
 *
 * Extra decoration (glow blobs, etc.) can be passed as children; it lands in
 * the same clipped wrapper.
 */
export function InteractiveGrid({
  containerRef,
  cellCount = 780,
  mask = "radial-gradient(120% 100% at 50% 34%, #000 32%, transparent 100%)",
  children,
}: {
  /** The section the pointer is tracked against. */
  containerRef: RefObject<HTMLElement | null>;
  /** Enough cells to tile the panel; they are empty divs. */
  cellCount?: number;
  /** Vignette applied to the static grid layer. */
  mask?: string;
  children?: React.ReactNode;
}) {
  const gridLitRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const cellsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let px = 0;
    let py = 0;
    const timers = new Map<HTMLElement, number>();

    const lightCell = (index: number, alpha: number, hold = 90) => {
      const cell = cellsRef.current?.children[index] as HTMLElement | undefined;
      if (!cell) return;

      cell.style.transition = "background .07s ease, box-shadow .07s ease";
      cell.style.background = `rgba(130,185,255,${(0.12 * alpha).toFixed(3)})`;
      cell.style.boxShadow = `inset 0 0 0 1px rgba(160,205,255,${(0.28 * alpha).toFixed(3)})`;

      window.clearTimeout(timers.get(cell));
      timers.set(
        cell,
        window.setTimeout(() => {
          cell.style.transition = "background 1.2s ease, box-shadow 1.2s ease";
          cell.style.background = "transparent";
          cell.style.boxShadow = "none";
        }, hold),
      );
    };

    const cellAt = (x: number, y: number, width: number) => {
      const cols = Math.floor(width / CELL);
      const col = Math.floor(x / CELL);
      const row = Math.floor(y / CELL);
      if (col < 0 || col >= cols || row < 0) return null;
      return { index: row * cols + col, col, row, cols };
    };

    const onMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      px = event.clientX - rect.left;
      py = event.clientY - rect.top;
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        const at = `${px}px ${py}px`;

        if (spotRef.current) {
          spotRef.current.style.background = `radial-gradient(circle 340px at ${at}, rgba(126,183,255,.15), rgba(126,183,255,0) 70%)`;
        }
        if (gridLitRef.current) {
          const litMask = `radial-gradient(circle 190px at ${at}, #000, transparent 74%)`;
          gridLitRef.current.style.maskImage = litMask;
          gridLitRef.current.style.webkitMaskImage = litMask;
        }

        const cell = cellAt(px, py, rect.width);
        if (!cell) return;

        lightCell(cell.index, 1);
        // Orthogonal neighbours glow strongly, diagonals faintly.
        const ring = (deltas: [number, number][], alpha: number) => {
          for (const [dx, dy] of deltas) {
            const col = cell.col + dx;
            const row = cell.row + dy;
            if (col >= 0 && col < cell.cols && row >= 0) {
              lightCell(row * cell.cols + col, alpha);
            }
          }
        };
        ring(
          [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ],
          0.4,
        );
        ring(
          [
            [1, 1],
            [-1, 1],
            [1, -1],
            [-1, -1],
          ],
          0.16,
        );
      });
    };

    const onLeave = () => {
      if (spotRef.current) spotRef.current.style.background = "none";
      if (gridLitRef.current) {
        const litMask =
          "radial-gradient(circle 0px at 50% 50%, #000, transparent 74%)";
        gridLitRef.current.style.maskImage = litMask;
        gridLitRef.current.style.webkitMaskImage = litMask;
      }
    };

    // Clicking the backdrop sends a square ripple outward from the cell.
    const onDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("a, button, input")) return;

      const rect = container.getBoundingClientRect();
      const cell = cellAt(
        event.clientX - rect.left,
        event.clientY - rect.top,
        rect.width,
      );
      if (!cell) return;

      const maxRow = Math.ceil(rect.height / CELL);
      for (let r = 0; r <= 4; r++) {
        window.setTimeout(() => {
          for (let dx = -r; dx <= r; dx++) {
            for (let dy = -r; dy <= r; dy++) {
              if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
              const col = cell.col + dx;
              const row = cell.row + dy;
              if (col >= 0 && col < cell.cols && row >= 0 && row < maxRow) {
                lightCell(
                  row * cell.cols + col,
                  Math.max(0.18, 1 - r * 0.22),
                  140,
                );
              }
            }
          }
        }, r * 70);
      }
    };

    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerleave", onLeave);
    container.addEventListener("pointerdown", onDown);

    return () => {
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      container.removeEventListener("pointerdown", onDown);
      if (frame) cancelAnimationFrame(frame);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [containerRef]);

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {/* Static blueprint grid, masked to fade at the edges. */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: GRID_LINES("rgba(255,255,255,.035)"),
          backgroundSize: `${CELL}px ${CELL}px`,
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
      {/* Brighter grid, revealed only inside the cursor's mask. */}
      <div
        ref={gridLitRef}
        className="absolute inset-0"
        style={{
          backgroundImage: GRID_LINES("rgba(154,203,255,.3)"),
          backgroundSize: `${CELL}px ${CELL}px`,
          maskImage:
            "radial-gradient(circle 0px at 50% 50%, #000, transparent 74%)",
          WebkitMaskImage:
            "radial-gradient(circle 0px at 50% 50%, #000, transparent 74%)",
        }}
      />
      {/* Soft spotlight that follows the cursor. */}
      <div ref={spotRef} className="absolute inset-0" />
      {/* Individually lit cells. */}
      <div
        ref={cellsRef}
        className="absolute inset-0 grid overflow-hidden"
        style={{
          gridTemplateColumns: `repeat(auto-fill, ${CELL}px)`,
          gridAutoRows: `${CELL}px`,
        }}
      >
        {Array.from({ length: cellCount }, (_, i) => (
          <div key={i} style={{ willChange: "background" }} />
        ))}
      </div>

      {children}
    </div>
  );
}
