// CanvasArea.jsx
// Receives `zoom` prop (number) and renders a scalable canvas area with drop support
import { useRef } from "react";
import ExperimentItem from "./ExperimentItem";

export default function CanvasArea({ zoom = 1, items = [], onAddItem, onMoveItem, width = 800, height = 600 }) {
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);

  // Handle dropping from palette
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const raw = e.dataTransfer.getData("application/json") || e.dataTransfer.getData("text/plain");
    if (!raw) return;
    let payload;
    try {
      payload = JSON.parse(raw);
    } catch (err) {
      return;
    }

    // Compute drop coordinates relative to the canvas content (unscaled coords)
    const contentEl = contentRef.current;
    if (!contentEl) return;
    const rect = contentEl.getBoundingClientRect();
    const clientX = e.clientX;
    const clientY = e.clientY;
    const x = (clientX - rect.left) / zoom;
    const y = (clientY - rect.top) / zoom;

    onAddItem && onAddItem({ type: payload.type || "item", x: Math.max(0, Math.min(x, width)), y: Math.max(0, Math.min(y, height)) });
  };

  // Move item handler wrapper: receives item id and new client coords and converts
  const handleMoveItem = (id, clientX, clientY) => {
    const contentEl = contentRef.current;
    if (!contentEl) return;
    const rect = contentEl.getBoundingClientRect();
    const x = (clientX - rect.left) / zoom;
    const y = (clientY - rect.top) / zoom;
    onMoveItem && onMoveItem(id, Math.max(0, Math.min(x, width)), Math.max(0, Math.min(y, height)));
  };

  return (
    // Outer container fills all available space
    <div className="flex-1 relative flex flex-col bg-[#f9faf9] overflow-hidden">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 80px",
        }}
      />

      {/* Scrollable canvas area */}
      <div className="flex-1 relative overflow-auto p-10" ref={wrapperRef} onDragOver={handleDragOver} onDrop={handleDrop}>
        {/* Zoom wrapper - scale everything inside */}
        <div className="inline-block transition-transform duration-150 ease-in-out" style={{ transform: `scale(${zoom})`, transformOrigin: "top left" }}>
          {/* Canvas content: fixed-size area where items live */}
          <div ref={contentRef} className="relative bg-white border border-gray-200 rounded-2xl shadow-md px-4 py-4" style={{ width: width + "px", height: height + "px" }}>
            {/* A simple centered hint when empty */}
            {items.length === 0 && (
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <div className="text-5xl mb-4">⬜</div>
                <p className="font-medium text-gray-700">Drag items here to start your experiment</p>
                <p className="text-sm text-gray-400 mt-2">Select components from the left panel and drop them onto the canvas.</p>
              </div>
            )}

            {/* Render placed items (positions are in unscaled coordinates) */}
            {items.map((it) => (
              <ExperimentItem key={it.id} item={it} zoom={zoom} onMove={(clientX, clientY) => handleMoveItem(it.id, clientX, clientY)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
