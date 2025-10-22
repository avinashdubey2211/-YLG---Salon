// import React from 'react'

// const Shop = () => {
//   return (
//     <div>Shop</div>
//   )
// }

// export default Shop


import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";


const categories = [
  "All products",
  "Cream & Suncream",
  "Facewash & Serum",
  "Gift Card",
  "Kerastase",
  "KEVIN MURPHY",
];

const sortOptions = [
  "Default sorting",
  "Sort by popularity",
  "Sort by average rating",
  "Sort by latest",
  "Sort by price: low to high",
  "Sort by price: high to low",
];

const products = [
  {
    name: "Beauty Secret Gift Card",
    img: "https://ylgindia.com/wp-content/uploads/2023/04/BSC-Web-600x399.jpg",
        price: "₹1,299.00",

  },
  {
    name: "Buona Terra Body Scrub",
    img: "https://ylgindia.com/wp-content/uploads/2025/03/Buona-Terra-Body-Scrub-600x600.png",
        price: "₹1,299.00",

  },
  {
    name: "Buonna Terra Face Scrub",
    img: "https://ylgindia.com/wp-content/uploads/2025/03/Buonna-Terra-Face-Scrub-600x600.png",
        price: "₹1,299.00",

  },
   {
    name: "Chromo Cream – Purple Shampoo 300ML",
    img: "https://ylgindia.com/wp-content/uploads/2023/11/9-600x799.png",
        price: "₹1,299.00",

  },
  // add 
   {
    name: "Chromo Creme – Blue Shampoo 300ML",
    img: "https://ylgindia.com/wp-content/uploads/2023/11/12-600x799.png",
        price: "₹1,299.00",

  },
  {
    name: "Chromo Creme – Green Shampoo 300ML",
    img: "https://ylgindia.com/wp-content/uploads/2023/11/13-600x799.png",
        price: "₹1,299.00",

  },
  {
    name: "Fibre Clinix Tribond Vibrancy Shampoo 300 ml",
    img: "https://ylgindia.com/wp-content/uploads/2024/03/18-600x600.jpg",
        price: "₹1,299.00",

  },
   {
    name: "Fibre Clinix Tame Shampoo 300 ml",
    img: "https://ylgindia.com/wp-content/uploads/2024/03/15-600x600.jpg",
        price: "₹1,299.00",

  },
   {
    name: "Kerastase – Elixir Ultime – L’Huile Originale Oil",
    img: "https://ylgindia.com/wp-content/uploads/2024/11/image_10_3b8e0e8c-dc61-421c-90f5-8fd66964be3a_1024x1024@2x.webp",
        price: "₹1,299.00",

  },
  {
    name: "KERASTASE AMINEXIL FORCE R 42*6ML",
    img: "https://ylgindia.com/wp-content/uploads/2024/11/kerastase-specific-aminexil-cure-anti-chute-intensive-42-6ml-reflexions-salon-1_700x700-600x600.webp",
        price: "₹1,299.00",

  },
  {
    name: "KERASTASE BAIN DENSITE 250ML",
    img: "https://ylgindia.com/wp-content/uploads/2024/11/KER_DENSIFIQUE_3474636403912_PACKSHOT-1.jpg",
        price: "₹1,299.00",

  },
   {
    name: "KERASTASE BAIN PREMIERE CONCENTRE DECALCIFIANT ULTRA-REPARATEUR 250ML",
    img: "https://ylgindia.com/wp-content/uploads/2024/11/PREMIERE-PRE-SHAMPO-Perfect-Execution3000w.webp",
        price: "₹1,299.00",

  },
   {
    name: "KERASTASE BAIN PREMIERE DECALCIFIANT REPARATEUR 250ML",
    img: "https://ylgindia.com/wp-content/uploads/2024/11/kerastase-premiere-bain-decalcifiant-reparateur-shampoo-for-damaged-hair-250ml-reflexions-salon-1_700x700-600x600.webp",
        price: "₹1,299.00",

  },
   {
    name: "KERASTASE BAIN SYMBIOSE CREAM ANTI-PELLICULAIRE 250ML",
    img: "https://ylgindia.com/wp-content/uploads/2024/11/Symbiose-Bain-Creme-Anti-Pelliculaire-new.jpg",
        price: "₹1,299.00",

  },
];

const Shop = () => {
  const [openCategory, setOpenCategory] = useState(false);
  const [openSort, setOpenSort] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All products");
  const [selectedSort, setSelectedSort] = useState("Default sorting");

  return (
    <>
    <div className="min-h-screen bg-white p-10">
      <h1 className="text-4xl font-semibold text-center mb-10">
        Carefully Selected Beauty Products
      </h1>

      <div className="flex flex-col md:flex-row items-center justify-between mb-10">
        {/* Left: Category Filter */}
        <div className="relative w-60 mb-4 md:mb-0">
          <button
            onClick={() => setOpenCategory(!openCategory)}
            className="w-full flex items-center justify-between border border-gray-400 rounded-md px-4 py-2 bg-white"
          >
            {selectedCategory}
            <FaChevronDown className="ml-2 text-gray-600" />
          </button>

          {openCategory && (
            <div className="absolute left-0 top-full w-full mt-1 border border-gray-300 rounded-md bg-white shadow-lg z-10 max-h-60 overflow-y-auto">
              {categories.map((cat, i) => (
                <p
                  key={i}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setOpenCategory(false);
                  }}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  {cat}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Right: Sort Dropdown */}
        <div className="relative w-60">
          <button
            onClick={() => setOpenSort(!openSort)}
            className="w-full flex items-center justify-between border border-gray-400 rounded-md px-4 py-2 bg-white"
          >
            {selectedSort}
            <FaChevronDown className="ml-2 text-gray-600" />
          </button>

          {openSort && (
            <div className="absolute right-0 top-full w-full mt-1 border border-gray-300 rounded-md bg-white shadow-lg z-10">
              {sortOptions.map((option, i) => (
                <p
                  key={i}
                  onClick={() => {
                    setSelectedSort(option);
                    setOpenSort(false);
                  }}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  {option}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Product Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center">
        {products.map((p, i) => (
          <div key={i} className="text-center">
            <img
              src={p.img}
              alt={p.name}
              className="w-56 h-64  py-10 object-cover mx-auto mb-3"
            />
            <h2 className="text-lg lg:text-lg md:text-sm py-3 font-medium">{p.name}</h2>
                        <p className="text-[#9c2d2b] font-semibold">{p.price}</p>

          </div>
        ))}
      </div>
    </div>

    {/* fooder  */}
     <footer className="bg-[#f6ebe7] text-black py-12 px-6 sm:px-10 md:px-16 lg:px-24">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
    
            {/* Column 1: Logo + Copyright */}
            <div className="flex flex-col items-center md:items-start space-y-4">
              <img
                src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
                alt="YLG Logo"
                className="w-32"
              />
              <p className="text-gray-400 text-sm text-center md:text-left">
                © 2022 YLG Salon
              </p>
            </div>
    
            {/* Column 2: Navigation */}
            <div className="flex flex-col items-center md:items-start space-y-2">
              <h3 className="font-semibold mb-2 text-lg">Navigation</h3>
              <a href="#" className="hover:text-yellow-400 transition">Our Story</a>
              <a href="#" className="hover:text-yellow-400 transition">Shop</a>
              <a href="#" className="hover:text-yellow-400 transition">Bridal</a>
              <a href="#" className="hover:text-yellow-400 transition">Institut</a>
              <a href="#" className="hover:text-yellow-400 transition">Contact</a>
            </div>
    
            {/* Column 3: More Links */}
            <div className="flex flex-col items-center md:items-start space-y-2">
              <h3 className="font-semibold mb-2 text-lg">Explore</h3>
              <a href="#" className="hover:text-yellow-400 transition">Gift Cards</a>
              <a href="#" className="hover:text-yellow-400 transition">Career</a>
              <a href="#" className="hover:text-yellow-400 transition">Franchise</a>
              <a href="#" className="hover:text-yellow-400 transition">Blog</a>
              <a href="#" className="hover:text-yellow-400 transition">Find a Salon</a>
            </div>
    
            {/* Column 4: Social Icons */}
            <div className="flex flex-col items-center md:items-start space-y-2">
              <h3 className="font-semibold mb-2 text-lg">Follow Us</h3>
             <div className="flex gap-4">
  <a href="#" className="hover:text-[#ff8fab] transition">
    <FaFacebookF size={24} />
  </a>
  <a href="#" className="hover:text-[#ff8fab] transition">
    <FaInstagram size={24} />
  </a>
  <a href="#" className="hover:text-[#ff8fab] transition">
    <FaYoutube size={24} />
  </a>
</div>

            </div>
    
          </div>
        </footer>
    </>
  );
};

export default Shop;
