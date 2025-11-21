import React, { useState, useEffect } from "react";
import api from "../../api";
import { toast, ToastContainer } from "react-toastify";

const MenuItemModal = ({ item, onClose, onSubmit, resId }) => {
  const initialFormState = {
    name: "",
    discription: "",
    category: "Main Course",
    price: "",
    image: null,
  };

  const [formData, setFormData] = useState(initialFormState);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name || "",
        discription: item.discription || "",
        category: item.category || "Main Course",
        price: item.price || "",
        image: null,
      });
      setImagePreview(item.imageUrl || "");
    } else {
      setFormData(initialFormState);
      setImagePreview("");
    }
  }, [item]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFormData((prev) => ({
        ...prev,
        image: file,
      }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const dataToSend = new FormData();
    Object.keys(formData).forEach((key) => {
      dataToSend.append(key, formData[key]);
    });

    if (item) {
      dataToSend.append("itemId", item.id);
    }

    try {
      setLoading(true);
      const res = await api.post(`/users/additem?userId=${resId}`, dataToSend, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.data) {
        onSubmit();
        onClose(); 
      }
    } catch (error) {
      toast.error("Failed to add item");
    } finally {
      setLoading(false); 
    }
  };

  const isEditing = !!item;

  return (
    <div className="fixed inset-0 bg-[#00000093] flex items-center justify-center z-50">
      <div className="shadow-[0px_0px_20px_1px] shadow-[#D4AF37] rounded-2xl bg-black border w-full max-w-lg p-6 relative max-h-[90vh] overflow-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#D4AF37] hover:text-white transition"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-[#D4AF37] text-center mb-4">
          {isEditing ? "Edit Menu Item" : "Add New Menu Item"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Menu item preview"
                className="w-full h-40 object-cover rounded-lg mb-2"
              />
            ) : (
              <div className="w-full h-40 bg-gray-800 rounded-lg flex items-center justify-center text-gray-500 mb-2">
                Image Preview
              </div>
            )}
            <label
              htmlFor="image-upload"
              className="cursor-pointer text-center w-full block bg-gray-700 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition"
            >
              Upload Image
            </label>
            <input
              id="image-upload"
              type="file"
              name="image"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          <div>
            <div className="text-white px-1">Item Name</div>
            <input
              type="text"
              name="name"
              placeholder="e.g., Paneer Butter Masala"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-[#D4AF37]"
              required
            />
          </div>

          <div>
            <div className="text-white px-1">Description</div>
            <textarea
              name="discription"
              placeholder="Describe the item"
              value={formData.discription}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-[#D4AF37]"
              rows={3}
              required
            />
          </div>

          <div>
            <div className="text-white px-1">Category</div>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-[#D4AF37]"
            >
              <option>Appetizer</option>
              <option>Main Course</option>
              <option>Dessert</option>
              <option>Beverage</option>
              <option>Vegetarian</option>
              <option>Non Vegetarian</option>
            </select>
          </div>

          <div>
            <div className="text-white px-1">Price (₹)</div>
            <input
              type="number"
              name="price"
              placeholder="e.g., 250.00"
              value={formData.price}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-[#D4AF37]"
              step="0.01"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full font-bold py-3 rounded-lg transition mt-6 ${loading
                ? "bg-gray-500 cursor-not-allowed text-white"
                : "bg-[#D4AF37] text-black hover:bg-yellow-500"
              }`}
          >
            {loading
              ? (isEditing ? "Saving..." : "Adding...")
              : (isEditing ? "Save Changes" : "Add Item")}
          </button>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

export default MenuItemModal;
