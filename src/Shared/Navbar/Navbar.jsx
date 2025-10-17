import React from "react";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-sm flex items-center justify-between px-8 py-4">
      {/* Logo */}
      <div className="flex items-center">
        <img
          src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
          alt="YLG Logo"
          className="w-20 h-auto"
        />
      </div>

      {/* Menu Items */}
      <ul className="hidden md:flex space-x-8 text-sm font-semibold text-black tracking-wide">
        <li className="hover:text-[#d19700] cursor-pointer">HOME</li>
        <li className="hover:text-[#d19700] cursor-pointer">SERVICE MENU</li>
        <li className="hover:text-[#d19700] cursor-pointer">BOOKING</li>
        <li className="hover:text-[#d19700] cursor-pointer">SHOP</li>
        <li className="hover:text-[#d19700] cursor-pointer">INSTITUT</li>
        <li className="hover:text-[#d19700] cursor-pointer">CAREERS</li>
        <li className="hover:text-[#d19700] cursor-pointer">FRANCHISE</li>
        <li className="hover:text-[#d19700] cursor-pointer">CONTACT US</li>
      </ul>

      {/* Social Icons */}
      <div className="flex space-x-4 text-black text-xl">
        <FaInstagram className="hover:text-[#d19700] cursor-pointer" />
        <FaFacebookF className="hover:text-[#d19700] cursor-pointer" />
        <FaYoutube className="hover:text-[#d19700] cursor-pointer" />
      </div>
    </nav>
  );
};

export default Navbar;
