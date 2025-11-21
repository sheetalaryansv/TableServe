import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import api from "../api";

const KYCRegistrationModal = ({ onClose, onSubmit, userId ,setResponce}) => {
  const token = localStorage.getItem("token");
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    tables: "",
    gstin: "",
    addhar: "",
    pancard: "",
    phoneNumber: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // First request: save KYC
      const res = await api.post(`/users/Kyc?userId=${userId}`, formData, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      // Second request: update submission flag
      const updateKYCSubmitted = await api.post(
        `/users/updateSubmittedKYC?userId=${userId}`,
        { submitted:   true },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Safely handle user update
      const user = updateKYCSubmitted.data.data;
      
      if (user) {
        localStorage.removeItem("user");
        localStorage.setItem("user", JSON.stringify(user));
      }
      onSubmit(formData);
      onClose();
    } catch (error) {
      console.error("Register failed", error);
      toast.error(
        error?.response?.data?.message || "Register failed! Please try again."
      );
    }
  };


  return (
    <div className="fixed inset-0 bg-[#00000093] bg-opacity-60 flex items-center justify-center z-50">
      <div className="shadow-[0px_0px_20px_1px] shadow-[#D4AF37] rounded-2xl bg-black border w-full max-w-lg p-6 relative h-120 overflow-auto example">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#D4AF37] hover:text-white transition"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-[#D4AF37] text-center mb-4">
          Restaurant KYC Registration
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="text-white px-1">Restaurant Name</div>
            <input
              type="text"
              name="name"
              placeholder="Enter Your Restaurant Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-[#D4AF37]"
              required
            />
          </div>
          <div>
            <div className="text-white px-1">Address</div>
            <textarea
              name="address"
              placeholder="Enter Your Complete Address"
              value={formData.address}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-[#D4AF37]"
              rows={2}
              required
            />
          </div>
          <div>
            <div className="text-white px-1">Number Of Tables</div>
            <input
              type="number"
              name="tables"
              placeholder="e.g. 25"
              value={formData.tables}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-[#D4AF37]"
              required
            />
          </div>
          <div>
            <div className="text-white px-1">GSTIN</div>
            <input
              type="text"
              name="gstin"
              placeholder="22AAAAA0000A1Z5"
              value={formData.gstin}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-[#D4AF37]"
              required
            />
          </div>
          <div>
            <div className="text-white px-1">Addhar Number</div>
            <input
              type="text"
              name="addhar"
              placeholder="12345 67890 1234"
              value={formData.addhar}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-[#D4AF37]"
              required
            />
          </div>
          <div>
            <div className="text-white px-1">PAN Number</div>
            <input
              type="text"
              name="pancard"
              placeholder="12AABCU1234Q"
              value={formData.pancard}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-2  rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-[#D4AF37]"
              required
            />
          </div>
          <div>
            <div className="text-white px-1">Phone Number</div>
            <input
              type="tel"
              name="phoneNumber"
              placeholder="1234567890"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-[#D4AF37]"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#D4AF37] text-black font-bold py-5 rounded-lg hover:bg-yellow-500 transition"
          >
            Submit KYC
          </button>
          <ToastContainer theme="dark" />
        </form>
      </div>
    </div>
  );
};

export default KYCRegistrationModal;
