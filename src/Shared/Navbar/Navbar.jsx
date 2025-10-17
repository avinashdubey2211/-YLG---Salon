

// import React, { useState } from "react";
// import { FaInstagram, FaFacebookF, FaYoutube, FaBars, FaTimes } from "react-icons/fa";

// const Navbar = () => {
//   const [openDropdown, setOpenDropdown] = useState(""); // which dropdown is open
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   const menuItems = [
//     { name: "HOME", dropdown: ["Landing", "About Us", "Awards & Media", "Blog"] },
//     { name: "SERVICE MENU", dropdown: ["All Services", "Hair", "Facial","Waxing","Hands & Feet","Men’s","Bridal"] },
//     { name: "BOOKING" },
//     { name: "SHOP", dropdown: ["All Products", "Terra", "Loreal", "Schwarzkopf", "Kerastase", "Olaplex", "Lotus", "Kevin Murphy", "Gift Card"] },
//     { name: "INSTITUT" },
//     { name: "CAREERS" },
//     { name: "FRANCHISE" },
//     { name: "CONTACT US" },
//   ];

//   const toggleDropdown = (name) => {
//     setOpenDropdown(openDropdown === name ? "" : name);
//   };

//   return (
//     <nav className="w-full bg-white shadow-sm flex items-center justify-between px-4 md:px-8 py-4 relative">
//       {/* Logo */}
//       <div className="flex items-center">
//         <img
//           src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
//           alt="YLG Logo"
//           className="w-20 h-auto"
//         />
//       </div>

//       {/* Desktop Menu */}
//       <ul className="hidden md:flex space-x-8 text-sm  text-gray-900 tracking-wide relative">
//         {menuItems.map((item) => (
//           <li
//             key={item.name}
//             className="cursor-pointer relative "
//             onMouseEnter={() => item.dropdown && setOpenDropdown(item.name)}
//             onMouseLeave={() => item.dropdown && setOpenDropdown("")}
//             onClick={() => item.dropdown && toggleDropdown(item.name)}
//           >
//             {item.name}
//             {item.dropdown && openDropdown === item.name && (
//               <ul className="absolute top-full left-0 mt-2 w-48 bg-white border rounded-md shadow-lg z-50">
//                 {item.dropdown.map((sub, i) => (
//                   <li key={i} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                     {sub}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </li>
//         ))}
//       </ul>

//       {/* Social Icons */}
//       <div className="hidden md:flex space-x-4 text-black text-xl">
//         <FaInstagram className="hover:text-[#d19700] cursor-pointer" />
//         <FaFacebookF className="hover:text-[#d19700] cursor-pointer" />
//         <FaYoutube className="hover:text-[#d19700] cursor-pointer" />
//       </div>

//       {/* Mobile Hamburger */}
//       <div className="md:hidden flex items-center">
//         <button
//           onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//           className="text-black text-2xl"
//         >
//           {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {isMobileMenuOpen && (
//         <ul className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col md:hidden text-sm font-semibold text-black">
//           {menuItems.map((item) => (
//             <li key={item.name} className="border-b border-gray-200">
//               <div
//                 className="px-4 py-3 flex justify-between items-center cursor-pointer"
//                 onClick={() =>
//                   item.dropdown ? toggleDropdown(item.name) : setIsMobileMenuOpen(false)
//                 }
//               >
//                 {item.name}
//                 {item.dropdown && <span>{openDropdown === item.name ? "▲" : "▼"}</span>}
//               </div>
//               {item.dropdown && openDropdown === item.name && (
//                 <ul className="flex flex-col bg-gray-50">
//                   {item.dropdown.map((sub, i) => (
//                     <li
//                       key={i}
//                       className="px-6 py-2 hover:bg-gray-100 cursor-pointer"
//                       onClick={() => setIsMobileMenuOpen(false)}
//                     >
//                       {sub}
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </li>
//           ))}

//           {/* Social Icons in Mobile Menu */}
//           <div className="flex justify-center space-x-4 py-4">
//             <FaInstagram className="hover:text-[#d19700] cursor-pointer" />
//             <FaFacebookF className="hover:text-[#d19700] cursor-pointer" />
//             <FaYoutube className="hover:text-[#d19700] cursor-pointer" />
//           </div>
//         </ul>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

// import React, { useState } from "react";
// import { FaInstagram, FaFacebookF, FaYoutube, FaBars, FaTimes, FaCut, FaSpa, FaPaintBrush } from "react-icons/fa";

// const Navbar = () => {
//   const [openDropdown, setOpenDropdown] = useState(""); // which dropdown is open
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   const menuItems = [
//     {
//       name: "HOME",
//       dropdown: ["Landing", "About Us", "Awards & Media", "Blog"],
//     },
//     {
//       name: "SERVICE MENU",
//       dropdown: [
//         { name: "Hair", icon: <FaCut /> },
// { name: "Hair Cut & Colour", icon: <FaCut /> },

//         { name: "YLG Hair Spa Page", icon: <FaSpa /> },
//         { name: "Kerastase Hair Spa", icon: <FaSpa /> },
//         { name: "Colour Care", icon: <FaPaintBrush /> },
//         { name: "Facial", icon: <FaSpa /> },
//         { name: "All Facials", icon: <FaSpa /> },
//         { name: "YLG Signature Facials", icon: <FaSpa /> },
//         { name: "European Light Therapy Facials", icon: <FaSpa /> },
//       ],
//     },
    // { name: "BOOKING" },
    // {
    //   name: "SHOP",
    //   dropdown: [
    //     "All Products",
    //     "Terra",
    //     "Loreal",
    //     "Schwarzkopf",
    //     "Kerastase",
    //     "Olaplex",
    //     "Lotus",
    //     "Kevin Murphy",
    //     "Gift Card",
    //   ],
    // },
    // { name: "INSTITUT" },
    // { name: "CAREERS" },
    // { name: "FRANCHISE" },
    // { name: "CONTACT US" },
//   ];

//   const toggleDropdown = (name) => {
//     setOpenDropdown(openDropdown === name ? "" : name);
//   };

//   return (
    // <nav className="w-full bg-white shadow-sm flex items-center justify-between px-4 md:px-8 py-4 relative">
//       {/* Logo */}
      // <div className="flex items-center">
//         <img
//           src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
//           alt="YLG Logo"
//           className="w-20 h-auto"
//         />
//       </div>

      // {/* Desktop Menu */}
      // <ul className="hidden md:flex space-x-8 text-sm font-semibold text-gray-900 tracking-wide relative">
      //   {menuItems.map((item) => (
      //     <li
      //       key={item.name}
      //       className="cursor-pointer relative hover:text-[#d19700]"
      //       onMouseEnter={() => item.dropdown && setOpenDropdown(item.name)}
      //       onMouseLeave={() => item.dropdown && setOpenDropdown("")}
      //       onClick={() => item.dropdown && toggleDropdown(item.name)}
      //     >
      //       {item.name}
      //       {item.dropdown && openDropdown === item.name && (
      //         <ul className="absolute top-full left-0 mt-2 w-64 bg-white border rounded-md shadow-lg z-50">
      //           {item.dropdown.map((sub, i) => (
      //             <li
      //               key={i}
      //               className="px-4 py-2 flex items-center gap-2 hover:bg-gray-100 cursor-pointer"
      //             >
      //               {sub.icon && sub.icon}
      //               <span>{sub.name || sub}</span>
      //             </li>
      //           ))}
      //         </ul>
      //       )}
      //     </li>
      //   ))}
      // </ul>

//       {/* Social Icons */}
//       <div className="hidden md:flex space-x-4 text-black text-xl">
//         <FaInstagram className="hover:text-[#d19700] cursor-pointer" />
//         <FaFacebookF className="hover:text-[#d19700] cursor-pointer" />
//         <FaYoutube className="hover:text-[#d19700] cursor-pointer" />
//       </div>

//       {/* Mobile Hamburger */}
//       <div className="md:hidden flex items-center">
//         <button
//           onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//           className="text-black text-2xl"
//         >
//           {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {isMobileMenuOpen && (
//         <ul className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col md:hidden text-sm font-semibold text-black">
//           {menuItems.map((item) => (
//             <li key={item.name} className="border-b border-gray-200">
//               <div
//                 className="px-4 py-3 flex justify-between items-center cursor-pointer"
//                 onClick={() =>
//                   item.dropdown ? toggleDropdown(item.name) : setIsMobileMenuOpen(false)
//                 }
//               >
//                 {item.name}
//                 {item.dropdown && <span>{openDropdown === item.name ? "▲" : "▼"}</span>}
//               </div>
//               {item.dropdown && openDropdown === item.name && (
//                 <ul className="flex flex-col bg-gray-50">
//                   {item.dropdown.map((sub, i) => (
//                     <li
//                       key={i}
//                       className="px-6 py-2 flex items-center gap-2 hover:bg-gray-100 cursor-pointer"
//                       onClick={() => setIsMobileMenuOpen(false)}
//                     >
//                       {sub.icon && sub.icon}
//                       <span>{sub.name || sub}</span>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </li>
//           ))}

//           {/* Social Icons in Mobile Menu */}
//           <div className="flex justify-center space-x-4 py-4">
//             <FaInstagram className="hover:text-[#d19700] cursor-pointer" />
//             <FaFacebookF className="hover:text-[#d19700] cursor-pointer" />
//             <FaYoutube className="hover:text-[#d19700] cursor-pointer" />
//           </div>
//         </ul>
//       )}
//     </nav>
//   );
// };

// export default Navbar;



// import React, { useState } from "react";
// import { AppBar, Toolbar, Button, Menu, MenuItem, Box, IconButton } from "@mui/material";
// import { FaInstagram, FaFacebookF, FaYoutube, FaBars, FaTimes, FaCut, FaSpa, FaPaintBrush } from "react-icons/fa";

// const menuItems = [
//   { name: "HOME", dropdown: ["Landing", "About Us", "Awards & Media", "Blog"] },
//   {
//     name: "SERVICE MENU",
//     dropdown: [
//       { name: "Hair" },
//       { name: "Hair Cut & Colour"},
//       { name: "YLG Hair Spa Page"},
//       { name: "Kerastase Hair Spa"},
//       { name: "Colour Care" },
//       { name: "Facial"},
//       { name: "All Facials" },
//       { name: "YLG Signature Facials" },
//       { name: "European Light Therapy Facials" },
//     ],
//   },
//   { name: "BOOKING" },
//     {
//       name: "SHOP",
//       dropdown: [
//         "All Products",
//         "Terra",
//         "Loreal",
//         "Schwarzkopf",
//         "Kerastase",
//         "Olaplex",
//         "Lotus",
//         "Kevin Murphy",
//         "Gift Card",
//       ],
//     },
//     { name: "INSTITUT" },
//     { name: "CAREERS" },
//     { name: "FRANCHISE" },
//     { name: "CONTACT US" },
// ];

// export default function Navbar() {
//   const [anchorEls, setAnchorEls] = useState({});
//   const [mobileOpen, setMobileOpen] = useState(false);

//   const handleMenuOpen = (event, menuName) => {
//     setAnchorEls((prev) => ({ ...prev, [menuName]: event.currentTarget }));
//   };

//   const handleMenuClose = (menuName) => {
//     setAnchorEls((prev) => ({ ...prev, [menuName]: null }));
//   };

//   return (
//     <AppBar position="static" color="default" sx={{ boxShadow: 1 }}>
//       <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
//         {/* Logo */}
//         <Box>
//           <img
//             src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
//             alt="YLG Logo"
//             style={{ width: 80 }}
//           />
//         </Box>

//         {/* Desktop Menu */}
//         <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
//           {menuItems.map((item) => (
//             <Box key={item.name}>
//               {item.dropdown ? (
//                 <>
//                   <Button
//                     onClick={(e) => handleMenuOpen(e, item.name)}
//                     sx={{ color: "black", fontWeight: "bold" }}
//                   >
//                     {item.name}
//                   </Button>
//                   <Menu
//                     anchorEl={anchorEls[item.name]}
//                     open={Boolean(anchorEls[item.name])}
//                     onClose={() => handleMenuClose(item.name)}
//                   >
//                     {item.dropdown.map((sub, idx) => (
//                       <MenuItem key={idx} onClick={() => handleMenuClose(item.name)}>
//                         {sub.icon && <Box sx={{ mr: 1 }}>{sub.icon}</Box>}
//                         {sub.name || sub}
//                       </MenuItem>
//                     ))}
//                   </Menu>
//                 </>
//               ) : (
//                 <Button sx={{ color: "black", fontWeight: "bold" }}>{item.name}</Button>
//               )}
//             </Box>
//           ))}
//         </Box>

//         {/* Social Icons */}
//         <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
//           <FaInstagram size={20} style={{ cursor: "pointer" }} />
//           <FaFacebookF size={20} style={{ cursor: "pointer" }} />
//           <FaYoutube size={20} style={{ cursor: "pointer" }} />
//         </Box>

//         {/* Mobile Hamburger */}
//         <Box sx={{ display: { xs: "flex", md: "none" } }}>
//           <IconButton onClick={() => setMobileOpen(!mobileOpen)}>
//             {mobileOpen ? <FaTimes /> : <FaBars />}
//           </IconButton>
//         </Box>
//       </Toolbar>

//       {/* Mobile Menu */}
//       {mobileOpen && (
//         <Box sx={{ display: { xs: "flex", md: "none" }, flexDirection: "column", p: 2, bgcolor: "white" }}>
//           {menuItems.map((item) => (
//             <Box key={item.name} sx={{ mb: 1 }}>
//               <Button
//                 fullWidth
//                 onClick={(e) => item.dropdown ? handleMenuOpen(e, item.name) : setMobileOpen(false)}
//                 sx={{ justifyContent: "space-between" }}
//               >
//                 {item.name}
//                 {item.dropdown && <span>{anchorEls[item.name] ? "▲" : "▼"}</span>}
//               </Button>
//               {item.dropdown && anchorEls[item.name] && (
//                 <Box sx={{ pl: 4, display: "flex", flexDirection: "column", bgcolor: "grey.100", borderRadius: 1 }}>
//                   {item.dropdown.map((sub, i) => (
//                     <Button key={i} onClick={() => setMobileOpen(false)} sx={{ justifyContent: "flex-start", py: 1 }}>
//                       {sub.icon && <Box sx={{ mr: 1 }}>{sub.icon}</Box>}
//                       {sub.name || sub}
//                     </Button>
//                   ))}
//                 </Box>
//               )}
//             </Box>
//           ))}
//         </Box>
//       )}
//     </AppBar>
//   );
// }

// import React, { useState } from "react";
// import { FaInstagram, FaFacebookF, FaYoutube, FaBars, FaTimes } from "react-icons/fa";

// const menuItems = [
//   { name: "HOME", dropdown: ["Landing", "About Us", "Awards & Media", "Blog"] },
//   {
//     name: "SERVICE MENU",
//     dropdown: [
//       "Hair",
//       "Hair Cut & Colour",
//       "YLG Hair Spa Page",
//       "Kerastase Hair Spa",
//       "Colour Care",
//       "Facial",
//       "All Facials",
//       "YLG Signature Facials",
//       "European Light Therapy Facials",
//     ],
//   },
//   { name: "BOOKING" },
//   {
//     name: "SHOP",
//     dropdown: [
//       "All Products",
//       "Terra",
//       "Loreal",
//       "Schwarzkopf",
//       "Kerastase",
//       "Olaplex",
//       "Lotus",
//       "Kevin Murphy",
//       "Gift Card",
//     ],
//   },
//   { name: "INSTITUT" },
//   { name: "CAREERS" },
//   { name: "FRANCHISE" },
//   { name: "CONTACT US" },
// ];

// export default function Navbar() {
//   const [openDropdown, setOpenDropdown] = useState("");
//   const [mobileOpen, setMobileOpen] = useState(false);

//   const toggleDropdown = (name) => {
//     setOpenDropdown(openDropdown === name ? "" : name);
//   };

//   return (
//     <nav className="w-full   bg-white shadow-sm  sticky top-0 z-50 font-sans">
//       <div className="max-w-7xl h-24 mx-auto px-4 md:px-8 flex justify-between items-center ">
//         {/* Logo */}
//         <div>
//           <img
//             src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
//             alt="YLG Logo"
//             className="w-20 h-auto"
//           />
//         </div>

//         {/* Desktop Menu (Large screens ≥1024px) */}
//         <ul className="hidden lg:flex space-x-8 text-sm  tracking-wide text-black">
//           {menuItems.map((item) => (
//             <li key={item.name} className="relative group">
//               <button
//                 onClick={() => item.dropdown && toggleDropdown(item.name)}
//                 className=" transition-colors duration-200"
//               >
//                 {item.name}
//               </button>
//               {item.dropdown && openDropdown === item.name && (
//                 <ul className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded shadow-lg z-50">
//                   {item.dropdown.map((sub, i) => (
//                     <li
//                       key={i}
//                       className="px-4 py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer transition-colors duration-150"
//                       onClick={() => setOpenDropdown("")}
//                     >
//                       {sub}
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </li>
//           ))}
//         </ul>

//         {/* Social Icons (Large screens ≥1024px) */}
//         <div className="hidden lg:flex space-x-4 text-black text-xl">
//           <FaInstagram className="hover:text-[#d19700] cursor-pointer transition-colors duration-200" />
//           <FaFacebookF className="hover:text-[#d19700] cursor-pointer transition-colors duration-200" />
//           <FaYoutube className="hover:text-[#d19700] cursor-pointer transition-colors duration-200" />
//         </div>

//         {/* Mobile/Tablet Hamburger (screens <1024px) */}
//         <div className="lg:hidden flex items-center">
//           <button onClick={() => setMobileOpen(!mobileOpen)}>
//             {mobileOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile/Tablet Menu (screens <1024px) */}
//       {mobileOpen && (
//         <div className="lg:hidden bg-white border-t shadow-md">
//           {menuItems.map((item) => (
//             <div key={item.name} className="border-b border-gray-200">
//               <button
//                 onClick={() => item.dropdown ? toggleDropdown(item.name) : setMobileOpen(false)}
//                 className="w-full px-4 py-3 flex justify-between items-center text-left text-gray-800 hover:bg-gray-100 transition-colors duration-150"
//               >
//                 {item.name}
//                 {item.dropdown && <span>{openDropdown === item.name ? "▲" : "▼"}</span>}
//               </button>
//               {item.dropdown && openDropdown === item.name && (
//                 <ul className="pl-6 bg-gray-50">
//                   {item.dropdown.map((sub, i) => (
//                     <li
//                       key={i}
//                       onClick={() => setMobileOpen(false)}
//                       className="py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer transition-colors duration-150"
//                     >
//                       {sub}
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           ))}
//           <div className="flex justify-center space-x-4 py-4">
//             <FaInstagram className="hover:text-[#d19700] cursor-pointer transition-colors duration-200" />
//             <FaFacebookF className="hover:text-[#d19700] cursor-pointer transition-colors duration-200" />
//             <FaYoutube className="hover:text-[#d19700] cursor-pointer transition-colors duration-200" />
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }






// import React, { useState } from "react";
// import { FaInstagram, FaFacebookF, FaYoutube, FaBars, FaTimes } from "react-icons/fa";

// const menuItems = [
//   { name: "HOME", dropdown: ["Landing", "About Us", "Awards & Media", "Blog"] },
//   {
//     name: "SERVICE MENU",
//     dropdown: [
//       "Hair",
//       "Hair Cut & Colour",
//       "YLG Hair Spa Page",
//       "Kerastase Hair Spa",
//       "Colour Care",
//       "Facial",
//       "All Facials",
//       "YLG Signature Facials",
//       "European Light Therapy Facials",
//     ],
//   },
//   { name: "BOOKING" },
//   {
//     name: "SHOP",
//     dropdown: [
//       "All Products",
//       "Terra",
//       "Loreal",
//       "Schwarzkopf",
//       "Kerastase",
//       "Olaplex",
//       "Lotus",
//       "Kevin Murphy",
//       "Gift Card",
//     ],
//   },
//   { name: "INSTITUT" },
//   { name: "CAREERS" },
//   { name: "FRANCHISE" },
//   { name: "CONTACT US" },
// ];

// export default function Navbar() {
//   const [openDropdown, setOpenDropdown] = useState("");
//   const [mobileOpen, setMobileOpen] = useState(false);

//   const toggleDropdown = (name) => {
//     setOpenDropdown(openDropdown === name ? "" : name);
//   };

//   return (
//     <nav className="w-full   bg-white shadow-sm  sticky top-0 z-50 font-sans">
//       <div className="max-w-7xl h-24 mx-auto px-4 md:px-8 flex justify-between items-center ">
//         {/* Logo */}
//         <div>
//           <img
//             src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
//             alt="YLG Logo"
//             className="w-20 h-auto"
//           />
//         </div>

//         {/* Desktop Menu (Large screens ≥1024px) */}
//         <ul className="hidden lg:flex space-x-8 text-sm  tracking-wide text-black">
//           {menuItems.map((item) => (
//             <li key={item.name} className="relative group">
//               <button
//                 onClick={() => item.dropdown && toggleDropdown(item.name)}
//                 className=" transition-colors duration-200"
//               >
//                 {item.name}
//               </button>
//               {item.dropdown && openDropdown === item.name && (
//                 <ul className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded shadow-lg z-50">
//                   {item.dropdown.map((sub, i) => (
//                     <li
//                       key={i}
//                       className="px-4 py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer transition-colors duration-150"
//                       onClick={() => setOpenDropdown("")}
//                     >
//                       {sub}
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </li>
//           ))}
//         </ul>

//         {/* Social Icons (Large screens ≥1024px) */}
//         <div className="hidden lg:flex space-x-4 text-black text-xl">
//           <FaInstagram className="hover:text-[#d19700] cursor-pointer transition-colors duration-200" />
//           <FaFacebookF className="hover:text-[#d19700] cursor-pointer transition-colors duration-200" />
//           <FaYoutube className="hover:text-[#d19700] cursor-pointer transition-colors duration-200" />
//         </div>

//         {/* Mobile/Tablet Hamburger (screens <1024px) */}
//         <div className="lg:hidden flex items-center">
//           <button onClick={() => setMobileOpen(!mobileOpen)}>
//             {mobileOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile/Tablet Menu (screens <1024px) */}
//       {mobileOpen && (
//         <div className="lg:hidden bg-white border-t shadow-md">
//           {menuItems.map((item) => (
//             <div key={item.name} className="border-b border-gray-200">
//               <button
//                 onClick={() => item.dropdown ? toggleDropdown(item.name) : setMobileOpen(false)}
//                 className="w-full px-4 py-3 flex justify-between items-center text-left text-gray-800 hover:bg-gray-100 transition-colors duration-150"
//               >
//                 {item.name}
//                 {item.dropdown && <span>{openDropdown === item.name ? "▲" : "▼"}</span>}
//               </button>
//               {item.dropdown && openDropdown === item.name && (
//                 <ul className="pl-6 bg-gray-50">
//                   {item.dropdown.map((sub, i) => (
//                     <li
//                       key={i}
//                       onClick={() => setMobileOpen(false)}
//                       className="py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer transition-colors duration-150"
//                     >
//                       {sub}
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           ))}
//           <div className="flex justify-center space-x-4 py-4">
//             <FaInstagram className="hover:text-[#d19700] cursor-pointer transition-colors duration-200" />
//             <FaFacebookF className="hover:text-[#d19700] cursor-pointer transition-colors duration-200" />
//             <FaYoutube className="hover:text-[#d19700] cursor-pointer transition-colors duration-200" />
//           </div>
//         </div>
//       )}
//     </nav>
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
  { name: "HOME", dropdown: ["Landing", "About Us", "Awards & Media", "Blog"] },
  {
    name: "SERVICE MENU",
    dropdown: [
      "Hair",
      "Hair Cut & Colour",
      "YLG Hair Spa Page",
      "Kerastase Hair Spa",
      "Colour Care",
      "Facial",
      "All Facials",
      "YLG Signature Facials",
      "European Light Therapy Facials",
    ],
  },
  { name: "BOOKING" },
  {
    name: "SHOP",
    dropdown: [
      "All Products",
      "Terra",
      "Loreal",
      "Schwarzkopf",
      "Kerastase",
      "Olaplex",
      "Lotus",
      "Kevin Murphy",
      "Gift Card",
    ],
  },
  { name: "INSTITUT" },
  { name: "CAREERS" },
  { name: "FRANCHISE" },
  { name: "CONTACT US" },
];

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navBg, setNavBg] = useState(false);
  const scrollRef = useRef(null);
    const navigate = useNavigate();

    const {pathname}=useLocation()


  // Navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setNavBg(window.scrollY > 50); // turns white after 50px scroll
    };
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
   "https://ylgindia.com/wp-content/uploads/2025/09/new-location-banner-mobile-1.png",
    "https://ylgindia.com/wp-content/uploads/2023/10/21-YLG_Final_High-Res-scaled.jpg",
    "https://ylgindia.com/wp-content/uploads/2023/11/Franchise-banner-Mobile.png",
  ];

  return (

    <>
   {pathname==="/"?<>
      {/* ✅ Transparent Navbar turns white on hover or scroll */}
      {/* <nav
        className={`w-full fixed top-0 z-50 font-sans transition-all duration-500 ${
          navBg ? "bg-white shadow-md" : "bg-transparent"
        } hover:bg-white md:bg-white lg:bg-transparent `}
      > */}
      <nav
  className={`w-full fixed top-0 z-50 font-sans transition-all duration-500 ${
    navBg ? "bg-white shadow-md" : "bg-transparent"
  } md:bg-white lg:${navBg ? "bg-white shadow-md" : "bg-transparent"}`}
>

        <div className="max-w-7xl h-24 mx-auto px-4 md:px-8 flex justify-between items-center">
          {/* Logo */}
          <div>
            <img
              src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
              alt="YLG Logo"
              className="w-20 h-auto"
                onClick={() => navigate("/")}
            />
          </div>

          {/* Desktop Menu */}
          <ul
            className={`hidden lg:flex space-x-8 text-sm tracking-wide ${
              navBg ? "text-black" : "text-black"
            } transition-colors duration-300`}
          >
            {menuItems.map((item) => (
              <li key={item.name} className="relative group">
                <button
                  onClick={() => item.dropdown && toggleDropdown(item.name)}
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
                        onClick={() => setOpenDropdown("")}
                      >
                        {sub}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* Social Icons */}
          <div
            className={`hidden lg:flex space-x-4 text-xl transition-colors duration-300 ${
              navBg ? "text-black" : "text-black"
            }`}
          >
            <FaInstagram className="hover:text-[#d19700] cursor-pointer" />
            <FaFacebookF className="hover:text-[#d19700] cursor-pointer" />
            <FaYoutube className="hover:text-[#d19700] cursor-pointer" />
          </div>

          {/* Mobile Hamburger */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? (
                <FaTimes className={`text-2xl ${navBg ? "text-black" : "text-black"}`} />
              ) : (
                <FaBars className={`text-2xl ${navBg ? "text-black" : "text-black"}`} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t shadow-md">
            {menuItems.map((item) => (
              <div key={item.name} className="border-b border-gray-200">
                <button
                  onClick={() =>
                    item.dropdown ? toggleDropdown(item.name) : setMobileOpen(false)
                  }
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
                        onClick={() => setMobileOpen(false)}
                        className="py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer"
                      >
                        {sub}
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

      {/* ✅ Image Slider (behind transparent navbar) */}
      <div className="relative w-full h-screen overflow-hidden">
        {/* Left Arrow */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 z-10"
        >
          <FaChevronLeft size={24} />
        </button>

        {/* Scroll Container */}
        <div
          ref={scrollRef}
          className="flex overflow-x-scroll scroll-smooth w-full h-full scrollbar-hide"
        >
          {images.map((img, index) => (
            <div key={index} className="w-full h-full flex-shrink-0">
              <img
                src={img}
                alt={`slide-${index}`}
                              onClick={() => navigate(img.route)} // ✅ navigate on click

                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 z-10"
        >
          <FaChevronRight size={24} />
        </button>
      </div>
    </>:  <nav
  className={`w-full sticky  top-0 z-50 font-sans transition-all duration-500 ${
    true ? "bg-white shadow-md" : "bg-transparent"
  } md:bg-white lg:${true ? "bg-white shadow-md" : "bg-transparent"}`}
>

        <div className="max-w-7xl h-24 mx-auto px-4 md:px-8 flex justify-between items-center">
          {/* Logo */}
          <div>
            <img
              src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
              alt="YLG Logo"
              className="w-20 h-auto"
                onClick={() => navigate("/")}
            />
          </div>

          {/* Desktop Menu */}
          <ul
            className={`hidden lg:flex space-x-8 text-sm tracking-wide ${
              navBg ? "text-black" : "text-black"
            } transition-colors duration-300`}
          >
            {menuItems.map((item) => (
              <li key={item.name} className="relative group">
                <button
                  onClick={() => item.dropdown && toggleDropdown(item.name)}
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
                        onClick={() => setOpenDropdown("")}
                      >
                        {sub}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* Social Icons */}
          <div
            className={`hidden lg:flex space-x-4 text-xl transition-colors duration-300 ${
              navBg ? "text-black" : "text-black"
            }`}
          >
            <FaInstagram className="hover:text-[#d19700] cursor-pointer" />
            <FaFacebookF className="hover:text-[#d19700] cursor-pointer" />
            <FaYoutube className="hover:text-[#d19700] cursor-pointer" />
          </div>

          {/* Mobile Hamburger */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? (
                <FaTimes className={`text-2xl ${navBg ? "text-black" : "text-black"}`} />
              ) : (
                <FaBars className={`text-2xl ${navBg ? "text-black" : "text-black"}`} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t shadow-md">
            {menuItems.map((item) => (
              <div key={item.name} className="border-b border-gray-200">
                <button
                  onClick={() =>
                    item.dropdown ? toggleDropdown(item.name) : setMobileOpen(false)
                  }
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
                        onClick={() => setMobileOpen(false)}
                        className="py-2 text-sm text-gray-800 hover:bg-gray-100 cursor-pointer"
                      >
                        {sub}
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
      </nav>}
    
    
    </>
  );
}
