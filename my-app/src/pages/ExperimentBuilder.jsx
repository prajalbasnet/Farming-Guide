import { useState } from "react";
import Sidebar from "../components/Sidebar";
import CanvasArea from "../components/CanvasArea";
import TopControls from "../components/TopControls";

export default function ExperimentBuilder() {
  // lift zoom state so controls can be single and canvas only renders content
  const [zoom, setZoom] = useState(1);

  // items on canvas: { id, type, x, y }
  const [items, setItems] = useState([]);

  const zoomIn = () => setZoom((z) => Math.min(z + 0.1, 2)); // max 200%
  const zoomOut = () => setZoom((z) => Math.max(z - 0.1, 0.5)); // min 50%
  const resetZoom = () => setZoom(1);

  const addItem = (item) => setItems((s) => [...s, { id: Date.now() + Math.random(), ...item }]);

  const moveItem = (id, x, y) => {
    setItems((s) => s.map((it) => (it.id === id ? { ...it, x, y } : it)));
  };

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 relative">
        <CanvasArea zoom={zoom} items={items} onAddItem={addItem} onMoveItem={moveItem} />
        <TopControls zoomIn={zoomIn} zoomOut={zoomOut} resetZoom={resetZoom} zoom={zoom} />
      </div>
    </div>
  );
}
