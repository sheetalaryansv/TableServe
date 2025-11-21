import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import MenuItemModal from "./ui/MenuItemModal";
import api from "../api";
import ToggleSwitch from './ui/ToggleSwitch';

export default function MenuItem({ resId }) {
  const categories = [
    "All",
    "Main Course",
    "Appetizer",
    "Vegetarian",
    "Dessert",
    "Beverage",
    "Non Vegetarian",
  ];

  const [menuItems, setMenuItems] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadingToggleIds, setLoadingToggleIds] = useState([]); // ✅ Loading state per item

  // Fetch Menu items from API
  const fetchMenuItem = async () => {
    try {
      const res = await api.get(
        `/users/getMenuItemsByRestaurantId?restaurantId=${resId}`
      );
      const parsedRestaurant =
        typeof res.data.data === "string"
          ? JSON.parse(res.data.data)
          : res.data.data;
      setMenuItems(parsedRestaurant || []);
    } catch (error) {
      console.error("Error fetching restaurant data:", error);
    }
  };

  useEffect(() => {
    fetchMenuItem();
  }, [resId]);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleItemAdded = () => {
    fetchMenuItem();
  };

  const filteredItems = (menuItems || []).filter((item) => {
    const matchCategory = filter === "All" || item.category === filter;
    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  // ✅ Update availability with loading state
  const updateAvailable = async (id) => {
    try {
      setLoadingToggleIds((prev) => [...prev, id]); // add loading
      const res = await api.get(`/users/toggleAvailable?itemId=${id}`);
      if (res) {
        fetchMenuItem();
      }
    } catch (err) {
      console.error("Cannot update availability:", err);
    } finally {
      setLoadingToggleIds((prev) => prev.filter((itemId) => itemId !== id)); // remove loading
    }
  };

  return (
    <div className="p-6 w-full">
      <h1 className="text-4xl font-bold dancingScript text-[#D4AF37]">
        Menu Management
      </h1>
      <p className="text-gray-400 mb-6">
        Manage your restaurant's menu items and availability.
      </p>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-[#111] p-4 rounded-lg text-center hover:shadow-[0_0_15px_2px_rgba(212,175,55,0.5)] transition-transform duration-300 hover:scale-105">
          <h2 className="text-2xl font-bold text-[#D4AF37]">
            {menuItems.length}
          </h2>
          <p className="text-gray-400">Total Items</p>
        </div>
        <div className="bg-[#111] p-4 rounded-lg text-center hover:shadow-[0_0_15px_2px_rgba(212,175,55,0.5)] transition-transform duration-300 hover:scale-105">
          <h2 className="text-2xl font-bold text-green-400">
            {menuItems.filter((i) => i.available === true).length}
          </h2>
          <p className="text-gray-400">Available Now</p>
        </div>
        <div className="bg-[#111] p-4 rounded-lg text-center hover:shadow-[0_0_15px_2px_rgba(212,175,55,0.5)] transition-transform duration-300 hover:scale-105">
          <h2 className="text-2xl font-bold text-red-400">
            {menuItems.filter((i) => i.available === false).length}
          </h2>
          <p className="text-gray-400">Unavailable</p>
        </div>
      </div>

      {/* Search + Button */}
      <div className="flex items-center justify-between mb-6">
        <div className="relative w-1/2">
          <input
            type="text"
            placeholder="Search menu items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#111] text-white placeholder-gray-400 border border-gray-600"
          />
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        </div>

        <button
          onClick={handleOpenModal}
          className="bg-[#D4AF37] text-black px-4 py-2 rounded-lg font-semibold transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_15px_2px_rgba(212,175,55,0.5)]"
        >
          + Add New Item
        </button>
      </div>

      {/* Category Buttons */}
      <div className="flex gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-1 rounded-full text-sm ${filter === cat
              ? "bg-[#D4AF37] text-black font-semibold"
              : "bg-[#111] text-gray-300 hover:bg-[#222]"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="relative bg-[#111] rounded-2xl shadow-lg overflow-hidden border border-gray-800 transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_20px_2px_rgba(212,175,55,0.3)]"
          >
            <div className="absolute top-2 left-2 flex gap-2 z-10">
              <span className="bg-black/70 text-white text-xs font-semibold px-2 py-1 rounded-lg shadow">
                {item.category}
              </span>
              <span
                className={`text-xs font-semibold px-2 py-1 rounded-lg shadow ${item.available === true
                  ? "bg-green-500 text-white"
                  : "bg-red-600 text-white"
                  }`}
              >
                {item.available ? "available" : "Unavailable"}
              </span>
            </div>

            <img
              src={item.image}
              alt={item.name}
              className="w-full h-40 object-cover rounded-t-2xl"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold text-white">{item.name}</h3>
              <p className="text-gray-400 text-sm mb-3">
                {item.discription.length > 50
                  ? item.discription.slice(0, 50) + "..."
                  : item.discription}
              </p>

              <div className="flex justify-between items-center">
                <span className="text-[#D4AF37] font-bold text-lg">
                  ₹{item.price.toFixed(2)}
                </span>

                <label className="flex items-center cursor-pointer">
                  <ToggleSwitch
                    isOn={item.available}
                    isLoading={loadingToggleIds.includes(item._id)} // ✅ pass loading
                    handleToggle={() => updateAvailable(item._id)}
                  />
                </label>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <MenuItemModal
          onClose={handleCloseModal}
          onSubmit={handleItemAdded}
          resId={resId}
        />
      )}
    </div>
  );
}
