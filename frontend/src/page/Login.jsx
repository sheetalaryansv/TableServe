import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { NavLink } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await api.post(
      "/users/login",
      { email, password },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    console.log("Login Response:", res.data);

    if (res.data) {
      const { accessToken, user } = res.data.data;

      // ✅ Save token + user info in localStorage
      localStorage.setItem("token", accessToken);
      localStorage.setItem("user", JSON.stringify(user));
      navigate("/dashboard");
    }
  } catch (error) {
    console.error("Login failed", error);
    toast.error(error.response?.data?.message || "Login failed! please try again");
  }
};

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-black text-gray-200 font-sans">
      <div className="relative lg:w-1/2 w-full h-64 lg:h-auto overflow-hidden">
        <img
          src="../images/res2.png"
          alt="Elegant restaurant interior"
          className="w-full h-full brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/100 via-black/10 to-transparent"></div>
      </div>
      <div className="lg:w-1/2 w-full flex items-center justify-center p-8 lg:p-12">
        <div className="w-full max-w-md bg-black shadow-xl p-8 space-y-6">
          <h2 className="text-3xl font-bold text-center text-[#D4AF37] uppercase tracking-wide dancingScript">
            Welcome Back
          </h2>
          <p className="text-center text-white text-sm">
            Access your TableServe Account
          </p>

          <form className="space-y-5" onSubmit={handleSubmit}>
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
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600  focus:ring-[#D4AF37] focus:border-[#D4AF37] text-white placeholder-gray-400 transition-colors duration-200"
                required
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              
              <a
                href="#"
                className="font-medium text-[#D4AF37] hover:text-[#a7871f] transition-colors duration-200"
              >
                Forgot your password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent shadow-sm text-lg font-bold text-black bg-[#D4AF37] hover:bg-[#a7871f] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#af9746] uppercase tracking-widest transition-colors duration-200"
            >
              Login
            </button>
            <ToastContainer theme="dark"/>
          </form>

          {/* Optional: Register link */}
          <p className="text-center text-sm text-gray-400 mt-6">
            Don't have an account?{" "}
            <NavLink
              to="/register"
              className="font-medium text-[#D4AF37] hover:text-[#a7871f] transition-colors duration-200"
            >
              Register here
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
