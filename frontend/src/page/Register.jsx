import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import api from "../api";
import { ToastContainer, toast } from 'react-toastify';

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post(
        "/users/register",
        { name, email, password }, // ✅ send the data
        {
          headers: {
            "Content-Type": "application/json", // ✅ tell backend it's JSON
          },
        }
      );
      toast.success(res.data.message)
    } catch (error) {
      console.error("Register failed", error);
      toast.error(error?.response?.data?.message || "Register failed! Please try again.")
    }
  };
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-black text-gray-200 font-sans">
      <div className="lg:w-1/2 w-full flex items-center justify-center p-8 lg:p-12">
        <div className="w-full max-w-md bg-black shadow-xl p-8 space-y-6">
          <h2 className="text-3xl font-bold text-center text-[#D4AF37] uppercase tracking-wide dancingScript">
            Register Yourself
          </h2>
          <p className="text-center text-white text-sm">
            Create your Account in TableServe
          </p>
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600  focus:ring-[#D4AF37] focus:border-[#D4AF37] text-white placeholder-gray-400 transition-colors duration-200"
                required
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600  focus:ring-[#D4AF37] focus:border-[#D4AF37] text-white placeholder-gray-400 transition-colors duration-200"
                required
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600  focus:ring-[#D4AF37] focus:border-[#D4AF37] text-white placeholder-gray-400 transition-colors duration-200"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent shadow-sm text-lg font-bold text-black bg-[#D4AF37] hover:bg-[#a7871f] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#af9746] uppercase tracking-widest transition-colors duration-200"
            >
              Register
            </button>
            <ToastContainer theme="dark" />
          </form>

          {/* Optional: Register link */}
          <p className="text-center text-sm text-gray-400 mt-6">
            Already have an account?{" "}
            <NavLink
              to="/login"
              className="font-medium text-[#D4AF37] hover:text-[#a7871f] transition-colors duration-200"
            >
              Login here
            </NavLink>
          </p>
        </div>
      </div>
      {/* Left Section: Restaurant Image */}
      <div className="relative lg:w-1/2 w-full h-64 lg:h-auto overflow-hidden">
        <img
          src="../images/res1.png" // Replace with a high-quality restaurant interior image
          alt="Elegant restaurant interior"
          className="w-full h-full brightness-50"
        />
        {/* Dark overlay for moodiness */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/100 via-black/10 to-transparent"></div>
        {/* Optional: Add a subtle logo or text over the image */}
      </div>
    </div>
  );
};

export default Register;
