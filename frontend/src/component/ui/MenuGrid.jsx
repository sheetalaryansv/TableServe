import React, { useState, useEffect } from "react";

/**
 * MenuGrid
 * - initialItems: array of { id, name, description, price, category, status, image }
 * - If you want parent to control status, see the "Controlled usage" note below.
 */
const MenuGrid = ({ initialItems = [] }) => {
  const [menuItems, setMenuItems] = useState(initialItems);

  // keep local state in sync when parent passes a new array
  useEffect(() => {
    setMenuItems(initialItems);
  }, [initialItems]);

  const toggleStatus = (id) => {
    console.log("toggleStatus called for", id); // debug line you can remove
    setMenuItems((prev) =>
      prev.map((it) =>
        it.id === id
          ? { ...it, status: it.status === "Available" ? "Unavailable" : "Available" }
          : it
      )
    );
  };

  return (
    <div className="grid grid-cols-3 gap-6">
      {menuItems.map((item) => (
        <article
          key={item.id}
          className="relative bg-[#0b0b0b] rounded-2xl shadow-lg overflow-hidden border border-gray-800
                     transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_20px_2px_rgba(212,175,55,0.3)]"
        >
          {/* Top Badges */}
          <div className="absolute top-3 left-3 flex gap-2 z-20 pointer-events-none">
            <span className="bg-black/60 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
              {item.category}
            </span>
          </div>

          {/* Status badge (top-right) */}
          <div className="absolute top-3 right-3 z-20">
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full shadow pointer-events-none
                ${item.status === "Available" ? "bg-[#D4AF37] text-black" : "bg-red-600 text-white"}`}
            >
              {item.status}
            </span>
          </div>

          {/* Image */}
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-40 object-cover rounded-t-2xl"
          />

          {/* Bottom Section */}
          <div className="p-4">
            <h3 className="text-lg font-semibold text-white">{item.name}</h3>
            <p className="text-gray-400 text-sm mb-3">
              {item.description?.length > 70 ? item.description.slice(0, 70) + "..." : item.description}
            </p>

            <div className="flex justify-between items-center">
              <span className="text-[#D4AF37] font-bold text-lg">${item.price.toFixed(2)}</span>

              {/* Toggle */}
              <label className="flex items-center cursor-pointer select-none">
                {/* accessible checkbox kept in DOM but visually hidden */}
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={item.status === "Available"}
                  onChange={() => toggleStatus(item.id)}
                  aria-label={`Toggle availability for ${item.name}`}
                />

                {/* clickable custom toggle (we also attach onClick so it's robust) */}
                <div
                  onClick={() => toggleStatus(item.id)}
                  role="switch"
                  aria-checked={item.status === "Available"}
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-300
                    ${item.status === "Available" ? "bg-[#D4AF37]" : "bg-gray-700"}`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300
                      ${item.status === "Available" ? "translate-x-6" : ""}`}
                  />
                </div>
              </label>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default MenuGrid;
