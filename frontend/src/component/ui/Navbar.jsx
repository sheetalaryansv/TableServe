import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full flex justify-between items-center px-5 md:px-20 py-5 relative">
      <div>
        <img src="../images/logo.png" className="w-16 md:w-20" />
      </div>
      <div className="hidden md:flex items-center justify-center">
        <ul className="flex gap-5">
          <NavLink to="/">
            <li className="uppercase dancingScript cursor-pointer text-white hover:text-[#D4AF37]">
              Home
            </li>
          </NavLink>
          <NavLink to="/">
            <li className="uppercase dancingScript cursor-pointer text-white hover:text-[#D4AF37]">
              About
            </li>
          </NavLink>
          <NavLink to="/">
            <li className="uppercase dancingScript cursor-pointer  text-white hover:text-[#D4AF37]">
              Contact
            </li>
          </NavLink>
        </ul>
      </div>
      <div className="hidden md:flex items-center gap-5">
        <NavLink to="/register">
          <button className="cursor-pointer dancingScript uppercase font-bold text-[#D4AF37] border border-transparent hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37] px-5 py-1 ">
            register
          </button>
        </NavLink>
        <NavLink to="/login">
          <button className="cursor-pointer  dancingScript uppercase font-bold text-[#D4AF37] border border-[#D4AF37] shadow-sm shadow-[#D4AF37] hover:bg-[#D4AF37] hover:text-black px-5 py-1 ">
            get started
          </button>
        </NavLink>
      </div>

      {/* responsive */}
      <button
        className=" cursor-pointer md:hidden z-50 text-[#D4AF37] p-2 magic-burger"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={32} /> : <Menu size={32} />}
      </button>
      <div
        className={`fixed top-0 right-0 h-full w-2/3 bg-black/95 backdrop-blur-md flex flex-col gap-6 p-10 transition-transform duration-500 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="flex flex-col gap-6">
          <NavLink to="/">
            <li className="uppercase dancingScript cursor-pointer text-white">
              Home
            </li>
          </NavLink>
          <NavLink to="/">
            <li className="uppercase dancingScript cursor-pointer text-white">
              About
            </li>
          </NavLink>
          <NavLink to="/">
            <li className="uppercase dancingScript cursor-pointer text-white">
              Contact
            </li>
          </NavLink>
        </ul>

        <div className="flex flex-col gap-4 mt-6">
          <NavLink to="/register">
            <button className="cursor-pointer dancingScript uppercase text-[#D4AF37] border border-[#D4AF37] shadow-sm shadow-[#D4AF37] hover:bg-[#D4AF37] hover:text-black px-5 py-2 ">
              register
            </button>
          </NavLink>
          <NavLink to="/login">
            <button className="cursor-pointer  dancingScript uppercase text-[#D4AF37] border border-[#D4AF37] shadow-sm shadow-[#D4AF37] hover:bg-[#D4AF37] hover:text-black px-5 py-2 ">
              get Started
            </button>
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
