import { useRef } from "react";

// Simple visual for an item placed on the canvas. Supports pointer drag to move.
// Props:
// - item: { id, type, x, y }
// - zoom: current zoom factor (to convert client coords to canvas coords)
// - onMove(clientX, clientY): called while dragging with client coordinates

export default function ExperimentItem({ item, zoom = 1, onMove }) {
  const elRef = useRef(null);

  const onPointerDown = (e) => {
    // Start pointer capture on the element so we keep receiving moves
    const el = elRef.current;
    if (!el) return;
    el.setPointerCapture(e.pointerId);

    const onPointerMove = (ev) => {
      ev.preventDefault();
      onMove && onMove(ev.clientX, ev.clientY);
    };

    const onPointerUp = (ev) => {
      ev.preventDefault();
      try {
        el.releasePointerCapture(e.pointerId);
      } catch (err) {}
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  // Visual style per type
  const bg = item.type === "water" ? "bg-blue-100" : item.type === "fertilizer" ? "bg-yellow-100" : "bg-green-100";
  const label = item.type.charAt(0).toUpperCase() + item.type.slice(1);

  return (
    <div
      ref={elRef}
      onPointerDown={onPointerDown}
      style={{ left: item.x + "px", top: item.y + "px", width: 80 + "px", height: 36 + "px" }}
      className={`absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center border rounded-md px-2 py-1 ${bg} cursor-grab`}
      title={label}
    >
      <span className="text-sm text-gray-700">{label}</span>
    </div>
  );
}
