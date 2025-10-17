// import React from "react";
// import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

// const Footer = () => {
//   return (
//     <footer className="bg-gray-900 text-white py-12 px-6 sm:px-10 md:px-16 lg:px-24">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

//         {/* Column 1: Logo + Copyright */}
//         <div className="flex flex-col items-center sm:items-start space-y-4">
//           <img
//             src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
//             alt="YLG Logo"
//             className="w-32"
//           />
//           <p className="text-gray-400 text-sm text-center sm:text-left">© 2022 YLG Salon</p>
//         </div>

//         {/* Column 2: Navigation */}
//         <div className="flex flex-col items-center sm:items-start space-y-2">
//           <h3 className="font-semibold mb-2 text-lg">Navigation</h3>
//           <a href="#" className="hover:text-yellow-400 transition">Our Story</a>
//           <a href="#" className="hover:text-yellow-400 transition">Shop</a>
//           <a href="#" className="hover:text-yellow-400 transition">Bridal</a>
//           <a href="#" className="hover:text-yellow-400 transition">Institut</a>
//           <a href="#" className="hover:text-yellow-400 transition">Contact</a>
//         </div>

//         {/* Column 3: More Links */}
//         <div className="flex flex-col items-center sm:items-start space-y-2">
//           <h3 className="font-semibold mb-2 text-lg">Explore</h3>
//           <a href="#" className="hover:text-yellow-400 transition">Gift Cards</a>
//           <a href="#" className="hover:text-yellow-400 transition">Career</a>
//           <a href="#" className="hover:text-yellow-400 transition">Franchise</a>
//           <a href="#" className="hover:text-yellow-400 transition">Blog</a>
//           <a href="#" className="hover:text-yellow-400 transition">Find a Salon</a>
//         </div>

//         {/* Column 4: Social Icons */}
//         <div className="flex flex-col items-center sm:items-start space-y-2">
//           <h3 className="font-semibold mb-2 text-lg">Follow Us</h3>
//           <div className="flex gap-4">
//             <a href="#" className="hover:text-yellow-400 transition"><FaFacebookF size={24} /></a>
//             <a href="#" className="hover:text-yellow-400 transition"><FaInstagram size={24} /></a>
//             <a href="#" className="hover:text-yellow-400 transition"><FaYoutube size={24} /></a>
//           </div>
//         </div>

//       </div>
//     </footer>
//   );
// };

// export default Footer;

import React from "react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6 sm:px-10 md:px-16 lg:px-24">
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
            <a href="#" className="hover:text-yellow-400 transition"><FaFacebookF size={24} /></a>
            <a href="#" className="hover:text-yellow-400 transition"><FaInstagram size={24} /></a>
            <a href="#" className="hover:text-yellow-400 transition"><FaYoutube size={24} /></a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
