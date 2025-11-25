import { useState } from "react";
import { Sun, Droplet, FlaskConical, Leaf } from "lucide-react";

export default function Sidebar() {
  const [organic, setOrganic] = useState(true);

  return (
    <div className="w-72 h-screen bg-white border-r border-gray-200 p-5 flex flex-col gap-5">
      <div>
        <h1 className="text-lg font-semibold">Hamro Sahayogi</h1>
        <p className="text-sm text-gray-500">Experiment Builder</p>
      </div>

      {/* Soil Type */}
      <div>
  <label className="text-sm font-medium">Soil Type</label>
  <select
    defaultValue=""
    className="w-full border border-gray-200 rounded-lg p-2 mt-2 text-sm focus:ring-2 focus:ring-green-500 outline-none"
  >
    <option value="" opacity-80 disabled hidden>
     Select soil type 
    </option>
    <option>Loamy Soil</option>
    <option>Clay Soil</option>
    <option>Sandy Soil</option>
  </select>
</div>


      {/* Crop Input */}
      <div>
        <label className="text-sm font-medium">Crops / Seeds</label>
        <input
          type="text"
          placeholder="Enter crop name"
          className="w-full border border-gray-200 rounded-lg p-2 mt-2 text-sm focus:ring-2 focus:ring-green-500 outline-none"
        />
      </div>

      {/* Fertilizer Box */}
      <div className="bg-white shadow-sm rounded-2xl border border-gray-100 p-4">
        <div className="flex items-center gap-2 mb-3">
          <FlaskConical size={18} className="text-green-600" />
          <h3 className="text-sm font-semibold text-gray-700">Fertilizer</h3>
        </div>

        {/* Organic Toggle */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-600">Organic</span>

          {/* Custom Toggle Switch */}
          <div
            onClick={() => setOrganic(!organic)}
            className={`w-10 h-5 flex items-center rounded-full cursor-pointer transition-colors duration-300 ${
              organic ? "bg-green-500" : "bg-gray-300"
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ${
                organic ? "translate-x-5" : "translate-x-1"
              }`}
            ></div>
          </div>
        </div>

        {/* Compost Dropdown */}
        <select className="w-full border border-gray-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-green-500 outline-none">
          <option>Compost</option>
          <option>Manure</option>
          <option>Vermicompost</option>
        </select>
      </div>

      {/* Water Tools */}
      <div>
        <label className="text-sm font-medium flex items-center gap-2">
          <Droplet size={16} /> Water Tools
        </label>
        <select className="w-full border border-gray-200 rounded-lg p-2 mt-2 text-sm focus:ring-2 focus:ring-green-500 outline-none">
          <option>Drip Irrigation</option>
          <option>Sprinkler</option>
        </select>
      </div>

      {/* Weather */}
      <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg shadow-sm border border-gray-100">
        <Sun className="text-yellow-500" />
        <div>
          <p className="text-sm font-medium">Sunny</p>
          <p className="text-xs text-gray-500">24°C, Light Breeze</p>
        </div>
      </div>

      {/* Experimental Zone */}
      <div>
        <label className="text-sm font-medium flex items-center gap-2">
          <Leaf size={16} /> Experimental Zone
        </label>
        <select className="w-full border border-gray-200 rounded-lg p-2 mt-2 text-sm focus:ring-2 focus:ring-green-500 outline-none">
          <option>Vermicompost Bed</option>
          <option>Greenhouse</option>
        </select>
      </div>

      {/* Palette - draggable items */}
      <div className="mt-auto">
        <label className="text-sm font-medium">Palette</label>
        <div className="grid grid-cols-1 gap-2 mt-2">
          <div
            draggable
            onDragStart={(e) => e.dataTransfer.setData('application/json', JSON.stringify({ type: 'seed' }))}
            className="cursor-grab bg-green-50 border border-green-100 rounded-lg p-2 text-sm"
          >
            Seed
          </div>

          <div
            draggable
            onDragStart={(e) => e.dataTransfer.setData('application/json', JSON.stringify({ type: 'water' }))}
            className="cursor-grab bg-blue-50 border border-blue-100 rounded-lg p-2 text-sm"
          >
            Water
          </div>

          <div
            draggable
            onDragStart={(e) => e.dataTransfer.setData('application/json', JSON.stringify({ type: 'fertilizer' }))}
            className="cursor-grab bg-yellow-50 border border-yellow-100 rounded-lg p-2 text-sm"
          >
            Fertilizer
          </div>
        </div>
      </div>
    </div>
  );
}
