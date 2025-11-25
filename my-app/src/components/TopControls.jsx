import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

// TopControls now receives handlers for zoom so there is a single source of truth
export default function TopControls({ zoomIn, zoomOut, resetZoom, zoom = 1 }) {
  return (
    <div className="absolute top-4 right-4 bg-white shadow rounded-xl p-2 flex items-center gap-2 z-20">
      <button
        onClick={zoomIn}
        title="Zoom In"
        className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-200 hover:shadow-md transition"
      >
        <ZoomIn className="text-gray-600" />
      </button>

      <button
        onClick={zoomOut}
        title="Zoom Out"
        className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-200 hover:shadow-md transition"
      >
        <ZoomOut className="text-gray-600" />
      </button>

      <button
        onClick={resetZoom}
        title="Reset Zoom"
        className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-200 hover:shadow-md transition"
      >
        <RotateCcw className="text-gray-600" />
      </button>

      {/* quick readout */}
      <div className="text-xs text-gray-600 px-2">{Math.round(zoom * 100)}%</div>
    </div>
  );
}
