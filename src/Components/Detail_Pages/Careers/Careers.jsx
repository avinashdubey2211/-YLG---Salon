import React from 'react'
import { FaEnvelope } from "react-icons/fa";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";



const Careers = () => {
  return (
  <>
     <div
        className="w-full h-[80vh] md:h-[80vh] bg-cover bg-center flex items-center px-6 md:px-16"
        style={{
          backgroundImage:
            "url('https://ylgindia.com/wp-content/uploads/2023/03/Careers-Mast.jpg')",
        }}
      >
        <div className="text-left px-10 max-w-lg">
          <h1 className="text-2xl md:text-4xl font-bold text-white">
              Careers</h1>
         
        </div>
      </div>

      <div className="w-full min-h-screen flex flex-col md:flex-row">
      {/* Left Section - Image */}
      <div className="w-full md:w-1/2 p-10 h-64 sm:h-80 md:h-auto">
        <img
          src="https://ylgindia.com/wp-content/uploads/2023/03/Careers-Head.jpg"
          alt="Careers"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Section - Text */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-4 sm:px-8 md:px-16 py-6 sm:py-12 bg-gray-50">
        <h2 className="text-xl sm:text-2xl md:text-4xl font-bold text-gray-800 mb-4">
          Notes on Culture
        </h2>
        <p className="text-gray-700 text-sm sm:text-base md:text-lg mb-4 leading-relaxed">
          We are always looking for the right talent. If you think you have what it
          takes to join the YLG family, then please do fill the adjoining form selecting
          appropriate option from the drop down. We will get back to you shortly.
        </p>
        <p className="text-gray-700 text-sm sm:text-base md:text-lg font-semibold">
          For current JOB openings call : +91 9731583303
        </p>
      </div>
    </div>

    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 text-center">
      {/* Optional Icon */}
      <FaEnvelope className="text-5xl text-blue-500 mb-6" />

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
        Join Our Team
      </h1>

      {/* Description */}
      <p className="text-gray-700 text-sm sm:text-base md:text-lg mb-8 max-w-xl">
        Please send us an email telling us a bit about yourself. <br />
        Oh… and attach your resume.
      </p>

      {/* Apply Now Button */}
      <button className="bg-gradient-to-r from-pink-500 via-yellow-400 to-green-500 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-300">
        Apply Now
      </button>
    </div>

    {/* fooder */}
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
  )
}

export default Careers