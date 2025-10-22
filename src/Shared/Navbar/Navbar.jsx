
// import React, { useState, useRef, useEffect } from "react";
// import {
//   FaChevronLeft,
//   FaChevronRight,
//   FaInstagram,
//   FaFacebookF,
//   FaYoutube,
//   FaBars,
//   FaTimes,
// } from "react-icons/fa";
// import { useLocation, useNavigate } from "react-router-dom";


// const menuItems = [
//   { name: "HOME", dropdown: ["Landing", "About Us", "Awards & Media", "Blog"] },
//   {
//     name: "SERVICE MENU",
//     dropdown: [ "Hair", "Hair Cut & Colour", "YLG Hair Spa Page","Kerastase Hair Spa", "Colour Care", "Facial", "All Facials", "YLG Signature Facials", "European Light Therapy Facials",
//     ],
//   },
//   { name: "BOOKING",
//        path: "/book_an_appointment",
//    },
//   {
//     name: "SHOP",
//     dropdown: [  "All Products",  "Terra",  "Loreal", "Schwarzkopf","Kerastase","Olaplex","Lotus","Kevin Murphy","Gift Card",
//     ],
//   },
//   { name: "INSTITUT",path: "/ylg_institu", },
//   { name: "CAREERS", path: "/careers" },
//   { name: "FRANCHISE", path: "/franchise" },
//   { name: "CONTACT US", path: "/contact" },
// ];

// export default function Navbar() {
//   const [openDropdown, setOpenDropdown] = useState("");
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [navBg, setNavBg] = useState(false);
//   const scrollRef = useRef(null);
//     const navigate = useNavigate();

//     const {pathname}=useLocation()


//   // Navbar background on scroll
//   useEffect(() => {
//     const handleScroll = () => {
//       setNavBg(window.scrollY > 50); // turns white after 50px scroll
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const toggleDropdown = (name) => {
//     setOpenDropdown(openDropdown === name ? "" : name);
//   };

//   // Slider scroll
//   const scroll = (direction) => {
//     if (scrollRef.current) {
//       const { scrollLeft, clientWidth } = scrollRef.current;
//       const scrollAmount =
//         direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
//       scrollRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
//     }
//   };

//   const images = [
//    "https://ylgindia.com/wp-content/uploads/2025/09/new-location-banner-mobile-1.png",
//     "https://ylgindia.com/wp-content/uploads/2023/10/21-YLG_Final_High-Res-scaled.jpg",
//     "https://ylgindia.com/wp-content/uploads/2023/11/Franchise-banner-Mobile.png",
//   ];

//   return (

//     <>
//    {pathname==="/"?<>
//       {/* ✅ Transparent Navbar turns white on hover or scroll */}
//       {/* <nav
//         className={`w-full fixed top-0 z-50 font-sans transition-all duration-500 ${
//           navBg ? "bg-white shadow-md" : "bg-transparent"
//         } hover:bg-white md:bg-white lg:bg-transparent `}
//       > */}
//       <nav
//   className={`w-full fixed top-0 z-50 font-sans transition-all duration-500 ${
//     navBg ? "bg-white shadow-md" : "bg-transparent"
//   } md:bg-white lg:${navBg ? "bg-white shadow-md" : "bg-transparent"}`}
// >

//         <div className="max-w-7xl h-24 mx-auto px-4 md:px-8 flex justify-between items-center">
//           {/* Logo */}
//           <div>
//             <img
//               src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
//               alt="YLG Logo"
//               className="w-20 h-auto"
//                 onClick={() => navigate("/")}
//             />
//           </div>

//           {/* Desktop Menu */}
//           <ul
//             className={`hidden lg:flex space-x-8 text-sm tracking-wide ${
//               navBg ? "text-black" : "text-black"
//             } transition-colors duration-300`}
//           >
//             {menuItems.map((item) => (
//               <li key={item.name} className="relative group">
//                 {/* <button
//                   onClick={() => item.dropdown && toggleDropdown(item.name)}
//                   className="transition-colors duration-200"
//                 >
//                   {item.name}
//                 </button> */}
//                 <button
//   onClick={() => {
//     if (item.path) navigate(item.path);      // Navigate if path exists
//     if (item.dropdown) toggleDropdown(item.name); // Toggle dropdown if exists
//   }}
//   className="transition-colors duration-200"
// >
//   {item.name}
// </button>

//                 {item.dropdown && openDropdown === item.name && (
//                   <ul className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded shadow-lg z-50">
//                     {item.dropdown.map((sub, i) => (
//                       <li
//                         key={i}
//                         className="px-4 py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer transition-colors duration-150"
//                         onClick={() => setOpenDropdown("")}
//                       >
//                         {sub}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </li>
//             ))}
//           </ul>

//           {/* Social Icons */}
//           <div
//             className={`hidden lg:flex space-x-4 text-xl transition-colors duration-300 ${
//               navBg ? "text-black" : "text-black"
//             }`}
//           >
//             <FaInstagram className="hover:text-[#d19700] cursor-pointer" />
//             <FaFacebookF className="hover:text-[#d19700] cursor-pointer" />
//             <FaYoutube className="hover:text-[#d19700] cursor-pointer" />
//           </div>

//           {/* Mobile Hamburger */}
//           <div className="lg:hidden flex items-center">
//             <button onClick={() => setMobileOpen(!mobileOpen)}>
//               {mobileOpen ? (
//                 <FaTimes className={`text-2xl ${navBg ? "text-black" : "text-black"}`} />
//               ) : (
//                 <FaBars className={`text-2xl ${navBg ? "text-black" : "text-black"}`} />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {mobileOpen && (
//           <div className="lg:hidden bg-white border-t shadow-md">
//             {menuItems.map((item) => (
//               <div key={item.name} className="border-b border-gray-200">
//                 <button
//                   onClick={() =>
//                     item.dropdown ? toggleDropdown(item.name) : setMobileOpen(false)
//                   }
//                   className="w-full px-4 py-3 flex justify-between items-center text-left text-gray-800 hover:bg-gray-100 transition-colors duration-150"
//                 >
//                   {item.name}
//                   {item.dropdown && <span>{openDropdown === item.name ? "▲" : "▼"}</span>}
//                 </button>
//                 {item.dropdown && openDropdown === item.name && (
//                   <ul className="pl-6 bg-gray-50">
//                     {item.dropdown.map((sub, i) => (
//                       <li
//                         key={i}
//                         onClick={() => setMobileOpen(false)}
//                         className="py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer"
//                       >
//                         {sub}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>
//             ))}
//             <div className="flex justify-center space-x-4 py-4">
//               <FaInstagram className="hover:text-[#d19700]" />
//               <FaFacebookF className="hover:text-[#d19700]" />
//               <FaYoutube className="hover:text-[#d19700]" />
//             </div>
//           </div>
//         )}
//       </nav>

//       {/* ✅ Image Slider (behind transparent navbar) */}
//       <div className="relative w-full h-screen overflow-hidden">
//         {/* Left Arrow */}
//         <button
//           onClick={() => scroll("left")}
//           className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 z-10"
//         >
//           <FaChevronLeft size={24} />
//         </button>

//         {/* Scroll Container */}
//         <div
//           ref={scrollRef}
//           className="flex overflow-x-scroll scroll-smooth w-full h-full scrollbar-hide"
//         >
//           {images.map((img, index) => (
//             <div key={index} className="w-full h-full flex-shrink-0">
//               <img
//                 src={img}
//                 alt={`slide-${index}`}
//                               onClick={() => navigate(img.route)} // ✅ navigate on click

//                 className="w-full h-full object-cover"
//               />
//             </div>
//           ))}
//         </div>

//         {/* Right Arrow */}
//         <button
//           onClick={() => scroll("right")}
//           className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 z-10"
//         >
//           <FaChevronRight size={24} />
//         </button>
//       </div>
//     </>:  <nav
//   className={`w-full sticky  top-0 z-50 font-sans transition-all duration-500 ${
//     true ? "bg-white shadow-md" : "bg-transparent"
//   } md:bg-white lg:${true ? "bg-white shadow-md" : "bg-transparent"}`}
// >

//         <div className="max-w-7xl h-24 mx-auto px-4 md:px-8 flex justify-between items-center">
//           {/* Logo */}
//           <div>
//             <img
//               src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
//               alt="YLG Logo"
//               className="w-20 h-auto"
//                 onClick={() => navigate("/")}
//             />
//           </div>

//           {/* Desktop Menu */}
//           <ul
//             className={`hidden lg:flex space-x-8 text-sm tracking-wide ${
//               navBg ? "text-black" : "text-black"
//             } transition-colors duration-300`}
//           >
//             {menuItems.map((item) => (
//               <li key={item.name} className="relative group">
//                 <button
                
//                   onClick={() => item.dropdown && toggleDropdown(item.name)}
//                   className="transition-colors duration-200"
//                 >
//                   {item.name}
//                 </button>
//                 {item.dropdown && openDropdown === item.name && (
//                   <ul className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded shadow-lg z-50">
//                     {item.dropdown.map((sub, i) => (
//                       <li
//                         key={i}
//                         className="px-4 py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer transition-colors duration-150"
//                         onClick={() => setOpenDropdown("")}
//                       >
//                         {sub}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </li>
//             ))}
//           </ul>

//           {/* Social Icons */}
//           <div
//             className={`hidden lg:flex space-x-4 text-xl transition-colors duration-300 ${
//               navBg ? "text-black" : "text-black"
//             }`}
//           >
//             <FaInstagram className="hover:text-[#d19700] cursor-pointer" />
//             <FaFacebookF className="hover:text-[#d19700] cursor-pointer" />
//             <FaYoutube className="hover:text-[#d19700] cursor-pointer" />
//           </div>

//           {/* Mobile Hamburger */}
//           <div className="lg:hidden flex items-center">
//             <button onClick={() => setMobileOpen(!mobileOpen)}>
//               {mobileOpen ? (
//                 <FaTimes className={`text-2xl ${navBg ? "text-black" : "text-black"}`} />
//               ) : (
//                 <FaBars className={`text-2xl ${navBg ? "text-black" : "text-black"}`} />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {mobileOpen && (
//           <div className="lg:hidden bg-white border-t shadow-md">
//             {menuItems.map((item) => (
//               <div key={item.name} className="border-b border-gray-200">
//                 <button
//                   onClick={() =>
//                     item.dropdown ? toggleDropdown(item.name) : setMobileOpen(false)
//                   }
//                   className="w-full px-4 py-3 flex justify-between items-center text-left text-gray-800 hover:bg-gray-100 transition-colors duration-150"
//                 >
//                   {item.name}
//                   {item.dropdown && <span>{openDropdown === item.name ? "▲" : "▼"}</span>}
//                 </button>
//                 {item.dropdown && openDropdown === item.name && (
//                   <ul className="pl-6 bg-gray-50">
//                     {item.dropdown.map((sub, i) => (
//                       <li
//                         key={i}
//                         onClick={() => setMobileOpen(false)}
//                         className="py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer"
//                       >
//                         {sub}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>
//             ))}
//             <div className="flex justify-center space-x-4 py-4">
//               <FaInstagram className="hover:text-[#d19700]" />
//               <FaFacebookF className="hover:text-[#d19700]" />
//               <FaYoutube className="hover:text-[#d19700]" />
//             </div>
//           </div>
//         )}
//       </nav>}
    
    
//     </>
//   );
// }





// import React, { useState, useRef, useEffect } from "react";
// import {
//   FaChevronLeft,
//   FaChevronRight,
//   FaInstagram,
//   FaFacebookF,
//   FaYoutube,
//   FaBars,
//   FaTimes,
// } from "react-icons/fa";
// import { useLocation, useNavigate } from "react-router-dom";


// const menuItems = [
//   { name: "HOME", dropdown: ["Landing", "About Us", "Awards & Media", "Blog"] },
//   {
//     name: "SERVICE MENU",
//     dropdown: [ "Hair", "Hair Cut & Colour", "YLG Hair Spa Page","Kerastase Hair Spa", "Colour Care", "Facial", "All Facials", "YLG Signature Facials", "European Light Therapy Facials",
//     ],
//   },
//   { name: "BOOKING",
//        path: "/book_an_appointment",
//    },
//   {
//     name: "SHOP",
//     dropdown: [  "All Products",  "Terra",  "Loreal", "Schwarzkopf","Kerastase","Olaplex","Lotus","Kevin Murphy","Gift Card",
//     ],
//   },
//   { name: "INSTITUT",path: "/ylg_institu", },
//   { name: "CAREERS", path: "/careers" },
//   { name: "FRANCHISE", path: "/franchise" },
//   { name: "CONTACT US", path: "/contact" },
// ];

// export default function Navbar() {
//   const [openDropdown, setOpenDropdown] = useState("");
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [navBg, setNavBg] = useState(false);
//   const scrollRef = useRef(null);
//     const navigate = useNavigate();

//     const {pathname}=useLocation()


//   // Navbar background on scroll
//   useEffect(() => {
//     const handleScroll = () => {
//       setNavBg(window.scrollY > 50); // turns white after 50px scroll
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const toggleDropdown = (name) => {
//     setOpenDropdown(openDropdown === name ? "" : name);
//   };

//   // Slider scroll
//   const scroll = (direction) => {
//     if (scrollRef.current) {
//       const { scrollLeft, clientWidth } = scrollRef.current;
//       const scrollAmount =
//         direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
//       scrollRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
//     }
//   };

//   const images = [
//    "https://ylgindia.com/wp-content/uploads/2025/09/new-location-banner-mobile-1.png",
//     "https://ylgindia.com/wp-content/uploads/2023/10/21-YLG_Final_High-Res-scaled.jpg",
//     "https://ylgindia.com/wp-content/uploads/2023/11/Franchise-banner-Mobile.png",
//   ];

//   return (

//     <>
//    {pathname==="/"?<>
//       {/* ✅ Transparent Navbar turns white on hover or scroll */}
//       {/* <nav
//         className={`w-full fixed top-0 z-50 font-sans transition-all duration-500 ${
//           navBg ? "bg-white shadow-md" : "bg-transparent"
//         } hover:bg-white md:bg-white lg:bg-transparent `}
//       > */}
//       <nav
//   className={`w-full fixed top-0 z-50 font-sans transition-all duration-500 ${
//     navBg ? "bg-white shadow-md" : "bg-transparent"
//   } md:bg-white lg:${navBg ? "bg-white shadow-md" : "bg-transparent"}`}
// >

//         <div className="max-w-7xl h-24 mx-auto px-4 md:px-8 flex justify-between items-center">
//           {/* Logo */}
//           <div>
//             <img
//               src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
//               alt="YLG Logo"
//               className="w-20 h-auto"
//                 onClick={() => navigate("/")}
//             />
//           </div>

//           {/* Desktop Menu */}
//           <ul
//             className={`hidden lg:flex space-x-8 text-sm tracking-wide ${
//               navBg ? "text-black" : "text-black"
//             } transition-colors duration-300`}
//           >
//             {menuItems.map((item) => (
//               <li key={item.name} className="relative group">
//                 {/* <button
//                   onClick={() => item.dropdown && toggleDropdown(item.name)}
//                   className="transition-colors duration-200"
//                 >
//                   {item.name}
//                 </button> */}
//                 <button
//   onClick={() => {
//     if (item.path) navigate(item.path);      // Navigate if path exists
//     if (item.dropdown) toggleDropdown(item.name); // Toggle dropdown if exists
//   }}
//   className="transition-colors duration-200"
// >
//   {item.name}
// </button>

//                 {item.dropdown && openDropdown === item.name && (
//                   <ul className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded shadow-lg z-50">
//                     {item.dropdown.map((sub, i) => (
//                       <li
//                         key={i}
//                         className="px-4 py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer transition-colors duration-150"
//                         onClick={() => setOpenDropdown("")}
//                       >
//                         {sub}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </li>
//             ))}
//           </ul>

//           {/* Social Icons */}
//           <div
//             className={`hidden lg:flex space-x-4 text-xl transition-colors duration-300 ${
//               navBg ? "text-black" : "text-black"
//             }`}
//           >
//             <FaInstagram className="hover:text-[#d19700] cursor-pointer" />
//             <FaFacebookF className="hover:text-[#d19700] cursor-pointer" />
//             <FaYoutube className="hover:text-[#d19700] cursor-pointer" />
//           </div>

//           {/* Mobile Hamburger */}
//           <div className="lg:hidden flex items-center">
//             <button onClick={() => setMobileOpen(!mobileOpen)}>
//               {mobileOpen ? (
//                 <FaTimes className={`text-2xl ${navBg ? "text-black" : "text-black"}`} />
//               ) : (
//                 <FaBars className={`text-2xl ${navBg ? "text-black" : "text-black"}`} />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {mobileOpen && (
//           <div className="lg:hidden bg-white border-t shadow-md">
//             {menuItems.map((item) => (
//               <div key={item.name} className="border-b border-gray-200">
//                 <button
//                   onClick={() =>
//                     item.dropdown ? toggleDropdown(item.name) : setMobileOpen(false)
//                   }
//                   className="w-full px-4 py-3 flex justify-between items-center text-left text-gray-800 hover:bg-gray-100 transition-colors duration-150"
//                 >
//                   {item.name}
//                   {item.dropdown && <span>{openDropdown === item.name ? "▲" : "▼"}</span>}
//                 </button>
//                 {item.dropdown && openDropdown === item.name && (
//                   <ul className="pl-6 bg-gray-50">
//                     {item.dropdown.map((sub, i) => (
//                       <li
//                         key={i}
//                         onClick={() => setMobileOpen(false)}
//                         className="py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer"
//                       >
//                         {sub}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>
//             ))}
//             <div className="flex justify-center space-x-4 py-4">
//               <FaInstagram className="hover:text-[#d19700]" />
//               <FaFacebookF className="hover:text-[#d19700]" />
//               <FaYoutube className="hover:text-[#d19700]" />
//             </div>
//           </div>
//         )}
//       </nav>

//       {/* ✅ Image Slider (behind transparent navbar) */}
//       <div className="relative w-full h-screen overflow-hidden">
//         {/* Left Arrow */}
//         <button
//           onClick={() => scroll("left")}
//           className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 z-10"
//         >
//           <FaChevronLeft size={24} />
//         </button>

//         {/* Scroll Container */}
//         <div
//           ref={scrollRef}
//           className="flex overflow-x-scroll scroll-smooth w-full h-full scrollbar-hide"
//         >
//           {images.map((img, index) => (
//             <div key={index} className="w-full h-full flex-shrink-0">
//               <img
//                 src={img}
//                 alt={`slide-${index}`}
//                               onClick={() => navigate(img.route)} // ✅ navigate on click

//                 className="w-full h-full object-cover"
//               />
//             </div>
//           ))}
//         </div>

//         {/* Right Arrow */}
//         <button
//           onClick={() => scroll("right")}
//           className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 z-10"
//         >
//           <FaChevronRight size={24} />
//         </button>
//       </div>
//     </>:  <nav
//   className={`w-full sticky  top-0 z-50 font-sans transition-all duration-500 ${
//     true ? "bg-white shadow-md" : "bg-transparent"
//   } md:bg-white lg:${true ? "bg-white shadow-md" : "bg-transparent"}`}
// >

//         <div className="max-w-7xl h-24 mx-auto px-4 md:px-8 flex justify-between items-center">
//           {/* Logo */}
//           <div>
//             <img
//               src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
//               alt="YLG Logo"
//               className="w-20 h-auto"
//                 onClick={() => navigate("/")}
//             />
//           </div>

//           {/* Desktop Menu */}
//         <ul className={`hidden lg:flex space-x-8 text-sm tracking-wide text-black transition-colors duration-300`}>
//   {menuItems.map((item) => (
//     <li key={item.name} className="relative group">
//       <button
//         onClick={() => {
//           if (item.path) navigate(item.path);      // ✅ works on all pages
//           if (item.dropdown) toggleDropdown(item.name); // toggle dropdown if exists
//         }}
//         className="transition-colors duration-200"
//       >
//         {item.name}
//       </button>

//       {item.dropdown && openDropdown === item.name && (
//         <ul className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded shadow-lg z-50">
//           {item.dropdown.map((sub, i) => (
//             <li
//               key={i}
//               className="px-4 py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer transition-colors duration-150"
//               onClick={() => setOpenDropdown("")}
//             >
//               {sub}
//             </li>
//           ))}
//         </ul>
//       )}
//     </li>
//   ))}
// </ul>


//           {/* Social Icons */}
//           <div
//             className={`hidden lg:flex space-x-4 text-xl transition-colors duration-300 ${
//               navBg ? "text-black" : "text-black"
//             }`}
//           >
//             <FaInstagram className="hover:text-[#d19700] cursor-pointer" />
//             <FaFacebookF className="hover:text-[#d19700] cursor-pointer" />
//             <FaYoutube className="hover:text-[#d19700] cursor-pointer" />
//           </div>

//           {/* Mobile Hamburger */}
//           <div className="lg:hidden flex items-center">
//             <button onClick={() => setMobileOpen(!mobileOpen)}>
//               {mobileOpen ? (
//                 <FaTimes className={`text-2xl ${navBg ? "text-black" : "text-black"}`} />
//               ) : (
//                 <FaBars className={`text-2xl ${navBg ? "text-black" : "text-black"}`} />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {mobileOpen && (
//           <div className="lg:hidden bg-white border-t shadow-md">
//             {menuItems.map((item) => (
//               <div key={item.name} className="border-b border-gray-200">
//                 <button
//                   onClick={() =>
//                     item.dropdown ? toggleDropdown(item.name) : setMobileOpen(false)
//                   }
//                   className="w-full px-4 py-3 flex justify-between items-center text-left text-gray-800 hover:bg-gray-100 transition-colors duration-150"
//                 >
//                   {item.name}
//                   {item.dropdown && <span>{openDropdown === item.name ? "▲" : "▼"}</span>}
//                 </button>
//                 {item.dropdown && openDropdown === item.name && (
//                   <ul className="pl-6 bg-gray-50">
//                     {item.dropdown.map((sub, i) => (
//                       <li
//                         key={i}
//                         onClick={() => setMobileOpen(false)}
//                         className="py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer"
//                       >
//                         {sub}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>
//             ))}
//             <div className="flex justify-center space-x-4 py-4">
//               <FaInstagram className="hover:text-[#d19700]" />
//               <FaFacebookF className="hover:text-[#d19700]" />
//               <FaYoutube className="hover:text-[#d19700]" />
//             </div>
//           </div>
//         )}
//       </nav>}
    
    
//     </>
//   );
// }






// import React, { useState, useRef, useEffect } from "react";
// import {
//   FaChevronLeft,
//   FaChevronRight,
//   FaInstagram,
//   FaFacebookF,
//   FaYoutube,
//   FaBars,
//   FaTimes,
// } from "react-icons/fa";
// import { useLocation, useNavigate } from "react-router-dom";


// const menuItems = [
//   { name: "HOME", dropdown: ["Landing", "About Us", "Awards & Media", "Blog"] },
//   {
//     name: "SERVICE MENU",
//     dropdown: [ "Hair", "Hair Cut & Colour", "YLG Hair Spa Page","Kerastase Hair Spa", "Colour Care", "Facial", "All Facials", "YLG Signature Facials", "European Light Therapy Facials",
//     ],
//   },
//   { name: "BOOKING",
//        path: "/book_an_appointment",
//    },
//   {
//     name: "SHOP",
//     dropdown: [  "All Products",  "Terra",  "Loreal", "Schwarzkopf","Kerastase","Olaplex","Lotus","Kevin Murphy","Gift Card",
//     ],
//   },
//   { name: "INSTITUT",path: "/ylg_institu", },
//   { name: "CAREERS", path: "/careers" },
//   { name: "FRANCHISE", path: "/franchise" },
//   { name: "CONTACT US", path: "/contact" },
// ];

// export default function Navbar() {
//   const [openDropdown, setOpenDropdown] = useState("");
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [navBg, setNavBg] = useState(false);
//   const scrollRef = useRef(null);
//     const navigate = useNavigate();

//     const {pathname}=useLocation()


//   // Navbar background on scroll
//   useEffect(() => {
//     const handleScroll = () => {
//       setNavBg(window.scrollY > 50); // turns white after 50px scroll
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const toggleDropdown = (name) => {
//     setOpenDropdown(openDropdown === name ? "" : name);
//   };

//   // Slider scroll
//   const scroll = (direction) => {
//     if (scrollRef.current) {
//       const { scrollLeft, clientWidth } = scrollRef.current;
//       const scrollAmount =
//         direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
//       scrollRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
//     }
//   };


//   const images = [
//   {
//     url: "https://ylgindia.com/wp-content/uploads/2025/09/new-location-banner-mobile-1.png",
//     path: "/book_an_appointment",
//   },
//   {
//     url: "https://ylgindia.com/wp-content/uploads/2023/10/21-YLG_Final_High-Res-scaled.jpg",
//     path: "/book_an_appointment",
//   },
//   {
//     url: "https://ylgindia.com/wp-content/uploads/2023/11/Franchise-banner-Mobile.png",
//     path: "/book_an_appointment",
//   },
// ];

//   return (

//     <>
//    {pathname==="/"?<>
     
//       <nav
//   className={`w-full fixed top-0 z-50 font-sans transition-all duration-500 ${
//     navBg ? "bg-white shadow-md" : "bg-transparent"
//   } md:bg-white lg:${navBg ? "bg-white shadow-md" : "bg-transparent"}`}
// >

//         <div className="max-w-7xl h-24 mx-auto px-4 md:px-8 flex justify-between items-center">
//           {/* Logo */}
//           <div>
//             <img
//               src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
//               alt="YLG Logo"
//               className="w-20 h-auto"
//                 onClick={() => navigate("/")}
//             />
//           </div>

//           {/* Desktop Menu */}
//           <ul
//             className={`hidden lg:flex space-x-8 text-sm tracking-wide ${
//               navBg ? "text-black" : "text-black"
//             } transition-colors duration-300`}
//           >
//             {menuItems.map((item) => (
//               <li key={item.name} className="relative group">
               
//                 <button
//   onClick={() => {
//     if (item.path) navigate(item.path);      // Navigate if path exists
//     if (item.dropdown) toggleDropdown(item.name); // Toggle dropdown if exists
//   }}
//   className="transition-colors duration-200"
// >
//   {item.name}
// </button>

//                 {item.dropdown && openDropdown === item.name && (
//                   <ul className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded shadow-lg z-50">
//                     {item.dropdown.map((sub, i) => (
//                       <li
//                         key={i}
//                         className="px-4 py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer transition-colors duration-150"
//                         onClick={() => setOpenDropdown("")}
//                       >
//                         {sub}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </li>
//             ))}
//           </ul>

//           {/* Social Icons */}
//           <div
//             className={`hidden lg:flex space-x-4 text-xl transition-colors duration-300 ${
//               navBg ? "text-black" : "text-black"
//             }`}
//           >
//             <FaInstagram className="hover:text-[#d19700] cursor-pointer" />
//             <FaFacebookF className="hover:text-[#d19700] cursor-pointer" />
//             <FaYoutube className="hover:text-[#d19700] cursor-pointer" />
//           </div>

//           {/* Mobile Hamburger */}
//           <div className="lg:hidden flex items-center">
//             <button onClick={() => setMobileOpen(!mobileOpen)}>
//               {mobileOpen ? (
//                 <FaTimes className={`text-2xl ${navBg ? "text-black" : "text-black"}`} />
//               ) : (
//                 <FaBars className={`text-2xl ${navBg ? "text-black" : "text-black"}`} />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {mobileOpen && (
//           <div className="lg:hidden bg-white border-t shadow-md">
//             {menuItems.map((item) => (
//               <div key={item.name} className="border-b border-gray-200">
//                 <button
//                   onClick={() =>
//                     item.dropdown ? toggleDropdown(item.name) : setMobileOpen(false)
//                   }
//                   className="w-full px-4 py-3 flex justify-between items-center text-left text-gray-800 hover:bg-gray-100 transition-colors duration-150"
//                 >
//                   {item.name}
//                   {item.dropdown && <span>{openDropdown === item.name ? "▲" : "▼"}</span>}
//                 </button>
//                 {item.dropdown && openDropdown === item.name && (
//                   <ul className="pl-6 bg-gray-50">
//                     {item.dropdown.map((sub, i) => (
//                       <li
//                         key={i}
//                         onClick={() => setMobileOpen(false)}
//                         className="py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer"
//                       >
//                         {sub}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>
//             ))}
//             <div className="flex justify-center space-x-4 py-4">
//               <FaInstagram className="hover:text-[#d19700]" />
//               <FaFacebookF className="hover:text-[#d19700]" />
//               <FaYoutube className="hover:text-[#d19700]" />
//             </div>
//           </div>
//         )}
//       </nav>

//       {/* ✅ Image Slider (behind transparent navbar) */}
//       <div className="relative w-full h-screen overflow-hidden">
//         {/* Left Arrow */}
//         <button
//           onClick={() => scroll("left")}
//           className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 z-10"
//         >
//           <FaChevronLeft size={24} />
//         </button>

//         {/* Scroll Container */}
//         <div
//           ref={scrollRef}
//           className="flex overflow-x-scroll scroll-smooth w-full h-full scrollbar-hide"
//         >
//           {images.map((img, index) => (
//             <div key={index} className="w-full h-full flex-shrink-0">
//               <img
//                 src={img.url}
//                 alt={`slide-${index}`}
//                              onClick={() => img.path && navigate(img.path)} // navigate 

//                 className="w-full h-full object-cover"
//               />
//             </div>
//           ))}
//         </div>

//         {/* Right Arrow */}
//         <button
//           onClick={() => scroll("right")}
//           className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 z-10"
//         >
//           <FaChevronRight size={24} />
//         </button>
//       </div>
//     </>:  <nav
//   className={`w-full sticky  top-0 z-50 font-sans transition-all duration-500 ${
//     true ? "bg-white shadow-md" : "bg-transparent"
//   } md:bg-white lg:${true ? "bg-white shadow-md" : "bg-transparent"}`}
// >

//         <div className="max-w-7xl h-24 mx-auto px-4 md:px-8 flex justify-between items-center">
//           {/* Logo */}
//           <div>
//             <img
//               src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
//               alt="YLG Logo"
//               className="w-20 h-auto"
//                 onClick={() => navigate("/")}
//             />
//           </div>

//           {/* Desktop Menu */}
//         <ul className={`hidden lg:flex space-x-8 text-sm tracking-wide text-black transition-colors duration-300`}>
//   {menuItems.map((item) => (
//     <li key={item.name} className="relative group">
//       <button
//         onClick={() => {
//           if (item.path) navigate(item.path);      // ✅ works on all pages
//           if (item.dropdown) toggleDropdown(item.name); // toggle dropdown if exists
//         }}
//         className="transition-colors duration-200"
//       >
//         {item.name}
//       </button>

//       {item.dropdown && openDropdown === item.name && (
//         <ul className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded shadow-lg z-50">
//           {item.dropdown.map((sub, i) => (
//             <li
//               key={i}
//               className="px-4 py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer transition-colors duration-150"
//               onClick={() => setOpenDropdown("")}
//             >
//               {sub}
//             </li>
//           ))}
//         </ul>
//       )}
//     </li>
//   ))}
// </ul>


//           {/* Social Icons */}
//           <div
//             className={`hidden lg:flex space-x-4 text-xl transition-colors duration-300 ${
//               navBg ? "text-black" : "text-black"
//             }`}
//           >
//             <FaInstagram className="hover:text-[#d19700] cursor-pointer" />
//             <FaFacebookF className="hover:text-[#d19700] cursor-pointer" />
//             <FaYoutube className="hover:text-[#d19700] cursor-pointer" />
//           </div>

//           {/* Mobile Hamburger */}
//           <div className="lg:hidden flex items-center">
//             <button onClick={() => setMobileOpen(!mobileOpen)}>
//               {mobileOpen ? (
//                 <FaTimes className={`text-2xl ${navBg ? "text-black" : "text-black"}`} />
//               ) : (
//                 <FaBars className={`text-2xl ${navBg ? "text-black" : "text-black"}`} />
//               )}
//             </button>
//           </div>
//         </div>

//        {/* Mobile Menu */}
// {mobileOpen && (
//   <div className="lg:hidden bg-white border-t shadow-md">
//     {menuItems.map((item) => (
//       <div key={item.name} className="border-b border-gray-200">
//         <button
//           onClick={() => {
//             if (item.path) {
//               navigate(item.path); // Navigate if path exists
//               setMobileOpen(false); // Close menu
//             }
//             if (item.dropdown) toggleDropdown(item.name); // Toggle dropdown if exists
//           }}
//           className="w-full px-4 py-3 flex justify-between items-center text-left text-gray-800 hover:bg-gray-100 transition-colors duration-150"
//         >
//           {item.name}
//           {item.dropdown && <span>{openDropdown === item.name ? "▲" : "▼"}</span>}
//         </button>

//         {item.dropdown && openDropdown === item.name && (
//           <ul className="pl-6 bg-gray-50">
//             {item.dropdown.map((sub, i) => (
//               <li
//                 key={i}
//                 onClick={() => {
//                   setMobileOpen(false); // Close menu on click
//                 }}
//                 className="py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer"
//               >
//                 {sub}
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>
//     ))}
//     <div className="flex justify-center space-x-4 py-4">
//       <FaInstagram className="hover:text-[#d19700]" />
//       <FaFacebookF className="hover:text-[#d19700]" />
//       <FaYoutube className="hover:text-[#d19700]" />
//     </div>
//   </div>
// )}

//       </nav>}
    
    
//     </>
//   );
// }


import React, { useState, useRef, useEffect } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";

const menuItems = [
  { name: "HOME", path: "/" },
  {
    name: "SERVICE MENU",
    dropdown: [
      { name: "Hair", path: "/hair" },
      { name: "Hair Cut & Colour", path: "/hair-cut-color" },
      { name: "YLG Hair Spa Page", path: "/ylg-hair-spa" },
      { name: "Kerastase Hair Spa", path: "/kerastase-hair-spa" },
      { name: "Colour Care", path: "/colour-care" },
      { name: "Facial", path: "/facial" },
      { name: "All Facials", path: "/all-facials" },
      { name: "YLG Signature Facials", path: "/ylg-signature-facials" },
      { name: "European Light Therapy Facials", path: "/european-light-facials" },
    ],
  },
  { name: "BOOKING", path: "/book_an_appointment" },
  {
    name: "SHOP",
    dropdown: [
      { name: "All Products", path: "/shop/all-products" },
      { name: "Terra", path: "/shop/terra" },
      { name: "Loreal", path: "/shop/loreal" },
      { name: "Schwarzkopf", path: "/shop/schwarzkopf" },
      { name: "Kerastase", path: "/shop/kerastase" },
      { name: "Olaplex", path: "/shop/olaplex" },
      { name: "Lotus", path: "/shop/lotus" },
      { name: "Kevin Murphy", path: "/shop/kevin-murphy" },
      { name: "Gift Card", path: "/shop/gift-card" },
    ],
  },
  { name: "INSTITUT", path: "/ylg_institu" },
  { name: "CAREERS", path: "/careers" },
  { name: "FRANCHISE", path: "/franchise" },
  { name: "CONTACT US", path: "/contact" },
];

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navBg, setNavBg] = useState(false);
  const scrollRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Navbar background on scroll
  useEffect(() => {
    const handleScroll = () => setNavBg(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? "" : name);
  };

  // Slider scroll
  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount =
        direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const images = [
    {
      url: "https://ylgindia.com/wp-content/uploads/2025/09/new-location-banner-mobile-1.png",
      path: "/book_an_appointment",
    },
    {
      url: "https://ylgindia.com/wp-content/uploads/2023/10/21-YLG_Final_High-Res-scaled.jpg",
      path: "/book_an_appointment",
    },
    {
      url: "https://ylgindia.com/wp-content/uploads/2023/11/Franchise-banner-Mobile.png",
      path: "/book_an_appointment",
    },
  ];

  return (
    <>
      {/* ✅ Home page with slider */}
      {pathname === "/" ? (
        <>
          <nav
            className={`w-full fixed top-0 z-50 font-sans transition-all duration-500 ${
              navBg ? "bg-white shadow-md" : "bg-transparent"
            }`}
          >
            <div className="max-w-7xl h-24 mx-auto px-4 md:px-8 flex justify-between items-center">
              {/* Logo */}
              <div>
                <img
                  src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
                  alt="YLG Logo"
                  className="w-20 h-auto cursor-pointer"
                  onClick={() => navigate("/")}
                />
              </div>

              {/* Desktop Menu */}
              <ul className="hidden lg:flex space-x-8 text-sm tracking-wide text-black transition-colors duration-300">
                {menuItems.map((item) => (
                  <li key={item.name} className="relative group">
                    <button
                      onClick={() => {
                        if (item.path) navigate(item.path);
                        if (item.dropdown) toggleDropdown(item.name);
                      }}
                      className="transition-colors duration-200"
                    >
                      {item.name}
                    </button>

                    {item.dropdown && openDropdown === item.name && (
                      <ul className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded shadow-lg z-50">
                        {item.dropdown.map((sub, i) => (
                          <li
                            key={i}
                            className="px-4 py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer transition-colors duration-150"
                            onClick={() => {
                              navigate(sub.path); // ✅ navigate dropdown item
                              setOpenDropdown("");
                            }}
                          >
                            {sub.name}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>

              {/* Social Icons */}
              <div className="hidden lg:flex space-x-4 text-xl text-black">
                <FaInstagram className="hover:text-[#d19700] cursor-pointer" />
                <FaFacebookF className="hover:text-[#d19700] cursor-pointer" />
                <FaYoutube className="hover:text-[#d19700] cursor-pointer" />
              </div>

              {/* Mobile Hamburger */}
              <div className="lg:hidden flex items-center">
                <button onClick={() => setMobileOpen(!mobileOpen)}>
                  {mobileOpen ? <FaTimes className="text-2xl text-black" /> : <FaBars className="text-2xl text-black" />}
                </button>
              </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
              <div className="lg:hidden bg-white border-t shadow-md">
                {menuItems.map((item) => (
                  <div key={item.name} className="border-b border-gray-200">
                    <button
                      onClick={() => {
                        if (item.path) {
                          navigate(item.path);
                          setMobileOpen(false);
                        } else if (item.dropdown) {
                          toggleDropdown(item.name);
                        }
                      }}
                      className="w-full px-4 py-3 flex justify-between items-center text-left text-gray-800 hover:bg-gray-100 transition-colors duration-150"
                    >
                      {item.name}
                      {item.dropdown && <span>{openDropdown === item.name ? "▲" : "▼"}</span>}
                    </button>

                    {item.dropdown && openDropdown === item.name && (
                      <ul className="pl-6 bg-gray-50">
                        {item.dropdown.map((sub, i) => (
                          <li
                            key={i}
                            onClick={() => {
                              navigate(sub.path); // ✅ navigate dropdown item
                              setMobileOpen(false);
                            }}
                            className="py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer"
                          >
                            {sub.name}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
                <div className="flex justify-center space-x-4 py-4">
                  <FaInstagram className="hover:text-[#d19700]" />
                  <FaFacebookF className="hover:text-[#d19700]" />
                  <FaYoutube className="hover:text-[#d19700]" />
                </div>
              </div>
            )}
          </nav>

          {/* Image Slider */}
          <div className="relative w-full h-screen overflow-hidden">
            <button
              onClick={() => scroll("left")}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 z-10"
            >
              <FaChevronLeft size={24} />
            </button>

            <div ref={scrollRef} className="flex overflow-x-scroll scroll-smooth w-full h-full scrollbar-hide">
              {images.map((img, index) => (
                <div key={index} className="w-full h-full flex-shrink-0">
                  <img
                    src={img.url}
                    alt={`slide-${index}`}
                    onClick={() => img.path && navigate(img.path)}
                    className="w-full h-full object-cover cursor-pointer"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={() => scroll("right")}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 z-10"
            >
              <FaChevronRight size={24} />
            </button>
          </div>
        </>
      ) : (
        /* ✅ Other pages Navbar */
        <nav className="w-full sticky top-0 z-50 bg-white shadow-md font-sans">
          <div className="max-w-7xl h-24 mx-auto px-4 md:px-8 flex justify-between items-center">
            {/* Logo */}
            <div>
              <img
                src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
                alt="YLG Logo"
                className="w-20 h-auto cursor-pointer"
                onClick={() => navigate("/")}
              />
            </div>

            {/* Desktop Menu */}
            <ul className="hidden lg:flex space-x-8 text-sm tracking-wide text-black transition-colors duration-300">
              {menuItems.map((item) => (
                <li key={item.name} className="relative group">
                  <button
                    onClick={() => {
                      if (item.path) navigate(item.path);
                      if (item.dropdown) toggleDropdown(item.name);
                    }}
                    className="transition-colors duration-200"
                  >
                    {item.name}
                  </button>

                  {item.dropdown && openDropdown === item.name && (
                    <ul className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded shadow-lg z-50">
                      {item.dropdown.map((sub, i) => (
                        <li
                          key={i}
                          className="px-4 py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer transition-colors duration-150"
                          onClick={() => {
                            navigate(sub.path);
                            setOpenDropdown("");
                          }}
                        >
                          {sub.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            {/* Social Icons */}
            <div className="hidden lg:flex space-x-4 text-xl text-black">
              <FaInstagram className="hover:text-[#d19700] cursor-pointer" />
              <FaFacebookF className="hover:text-[#d19700] cursor-pointer" />
              <FaYoutube className="hover:text-[#d19700] cursor-pointer" />
            </div>

            {/* Mobile Hamburger */}
            <div className="lg:hidden flex items-center">
              <button onClick={() => setMobileOpen(!mobileOpen)}>
                {mobileOpen ? <FaTimes className="text-2xl text-black" /> : <FaBars className="text-2xl text-black" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileOpen && (
            <div className="lg:hidden bg-white border-t shadow-md">
              {menuItems.map((item) => (
                <div key={item.name} className="border-b border-gray-200">
                  <button
                    onClick={() => {
                      if (item.path) {
                        navigate(item.path);
                        setMobileOpen(false);
                      } else if (item.dropdown) {
                        toggleDropdown(item.name);
                      }
                    }}
                    className="w-full px-4 py-3 flex justify-between items-center text-left text-gray-800 hover:bg-gray-100 transition-colors duration-150"
                  >
                    {item.name}
                    {item.dropdown && <span>{openDropdown === item.name ? "▲" : "▼"}</span>}
                  </button>

                  {item.dropdown && openDropdown === item.name && (
                    <ul className="pl-6 bg-gray-50">
                      {item.dropdown.map((sub, i) => (
                        <li
                          key={i}
                          onClick={() => {
                            navigate(sub.path);
                            setMobileOpen(false);
                          }}
                          className="py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer"
                        >
                          {sub.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              <div className="flex justify-center space-x-4 py-4">
                <FaInstagram className="hover:text-[#d19700]" />
                <FaFacebookF className="hover:text-[#d19700]" />
                <FaYoutube className="hover:text-[#d19700]" />
              </div>
            </div>
          )}
        </nav>
      )}
    </>
  );
}

