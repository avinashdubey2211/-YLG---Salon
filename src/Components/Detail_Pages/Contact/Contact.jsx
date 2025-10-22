// import React from 'react';

// const Contact = () => {
//   return (
//     <>
//     <div
//       className="w-full h-[60vh] bg-cover bg-center flex items-center justify-center"
//       style={{
//         backgroundImage: "url('https://firstsight.design/cherie/beauty/wp-content/uploads/2020/07/Service-Menu-Hero.png')",
//       }}
//     >
//       <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-black text-center drop-shadow-lg">
//         Contact
//       </h1>
//     </div>
//  <div>
   

//       {/* Contact Form Section */}
//       <div className="max-w-5xl mx-auto px-4 md:px-16 py-16">
//         {/* Title & Description */}
//         <div className="text-center mb-10">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
//             Drop Us a Line
//           </h2>
//           <p className="text-gray-700 text-base md:text-lg">
//             Leave us a message and we will get back to you as soon as possible. We’d love hearing from you.
//           </p>
//         </div>

//         {/* Form */}
//         <form className="space-y-6">
//           {/* Name, Email, Phone in one line */}
//           <div className="flex flex-col md:flex-row gap-4">
//             <input
//               type="text"
//               placeholder="Name *"
//               className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
//             />
//             <input
//               type="email"
//               placeholder="Email Address *"
//               className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
//             />
//             <input
//               type="tel"
//               placeholder="Phone"
//               className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
//             />
//           </div>

//           {/* Subject */}
//           <input
//             type="text"
//             placeholder="Subject"
//             className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
//           />

//           {/* Message */}
//           <textarea
//             placeholder="Message"
//             rows={6}
//             className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
//           ></textarea>

//           {/* Submit Button */}
//           <div className="text-center">
//             <button
//               type="submit"
//               className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-semibold py-3 px-6 rounded-lg hover:opacity-90 transition"
//             >
//               Send Message
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
// </>



//   );
// };

// export default Contact;
import React from 'react';
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";


const Contact = () => {
  return (
    <>
      {/* Hero Section */}
      <div
        className="w-full h-[60vh] sm:h-[70vh] md:h-[60vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('https://firstsight.design/cherie/beauty/wp-content/uploads/2020/07/Service-Menu-Hero.png')",
        }}
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-black text-center drop-shadow-lg">
          Contact
        </h1>
      </div>

      {/* Contact Form Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-16 py-16">
        {/* Title & Description */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-3">
            Drop Us a Line
          </h2>
          <p className="text-gray-700 text-base sm:text-lg md:text-xl">
            Leave us a message and we will get back to you as soon as possible. We’d love hearing from you.
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6">
          {/* Name, Email, Phone in one line on md+, stacked on mobile */}
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Name *"
              className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <input
              type="email"
              placeholder="Email Address *"
              className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <input
              type="tel"
              placeholder="Phone"
              className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          {/* Subject */}
          <input
            type="text"
            placeholder="Subject"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />

          {/* Message */}
          <textarea
            placeholder="Message"
            rows={6}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
          ></textarea>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-semibold py-3 px-6 sm:px-8 rounded-lg hover:opacity-90 transition text-base sm:text-lg"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>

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
    </>
  );
};

export default Contact;
