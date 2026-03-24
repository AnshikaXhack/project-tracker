import { useRef } from "react";

export function useDrag(
  onDrop: (id: string, status: string) => void
) {
  const drag = useRef<any>(null);

  const start = (e: React.PointerEvent, task: any) => {
    const el = e.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();

    // ✅ Create ghost
    const ghost = el.cloneNode(true) as HTMLElement;

    Object.assign(ghost.style, {
      position: "fixed",
      top: rect.top + "px",
      left: rect.left + "px",
      width: rect.width + "px",
      opacity: "0.85",
      pointerEvents: "none",
      zIndex: "1000",
      boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
    });

    document.body.appendChild(ghost);

    // ✅ Hide original instead of removing
    el.style.opacity = "0.3";

    drag.current = {
      id: task.id,
      ghost,
      originalEl: el,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
  };

  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;

    d.ghost.style.left = e.clientX - d.offsetX + "px";
    d.ghost.style.top = e.clientY - d.offsetY + "px";
  };

  const end = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;

    const target = document
      .elementsFromPoint(e.clientX, e.clientY)
      .find((el): el is HTMLElement => {
        return (el as HTMLElement).dataset?.column !== undefined;
      });

    if (target) {
      onDrop(d.id, target.dataset.column!);
    }

    // ✅ Restore original
    d.originalEl.style.opacity = "1";

    // ✅ Remove ghost
    d.ghost.remove();

    drag.current = null;

    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", end);
  };

  return { start };
}