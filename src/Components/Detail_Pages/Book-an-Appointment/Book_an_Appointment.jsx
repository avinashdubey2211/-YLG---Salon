
// import React from "react";

// const Book_an_Appointment = () => {
//   return (
//     <div
//       className="w-full h-[85vh] bg-cover bg-center flex items-center px-8 md:px-16"
//       style={{
//         backgroundImage:
//           "url('https://ylgindia.com/wp-content/uploads/2023/04/BookingMastHead.png')",
//       }}
//     >
//       <div className="text-left max-w-lg">
//         <h1 className="text-xl md:text-4xl font-bold text-white">
//           Book an Appointment
//         </h1>
       
//       </div>
//     </div>

//     // search  bar 
//   );
// };

// export default Book_an_Appointment;



import React, { useState } from "react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";


const Book_an_Appointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    bookingDate: "",
    preferredTime: "",
    service: "",
    city: "",
    store: "",
  });

  const services = ["Hair", "Facial", "Waxing", "Spa"];
  const cities = ["Delhi", "Mumbai", "Bangalore"];
  const stores = ["Store 1", "Store 2", "Store 3"];
  const times = ["10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM"];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form submitted!");
  };

  return (
    <>
    <div className="w-full min-h-screen bg-gray-100">
      {/* Header Section */}
      <div
        className="w-full h-[80vh] md:h-[80vh] bg-cover bg-center flex items-center px-6 md:px-16"
        style={{
          backgroundImage:
            "url('https://ylgindia.com/wp-content/uploads/2023/04/BookingMastHead.png')",
        }}
      >
        <div className="text-left max-w-lg">
          <h1 className="text-2xl md:text-4xl font-bold text-white">
            Book an Appointment
          </h1>
          <p className="mt-2 text-white text-sm md:text-lg">
            Schedule your visit easily with our online booking system.
          </p>
        </div>
      </div>

      {/* Booking Form Section */}
      <div className="flex justify-center items-center py-12 px-4 md:px-8">
        <form
          onSubmit={handleSubmit}
          className="bg-gradient-to-r from-purple-50 to-purple-100 shadow-xl rounded-2xl p-6 md:p-10 w-full max-w-2xl space-y-6"
        >
          {/* Name */}
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter Name"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter Email"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Number */}
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">Number</label>
            <input
              type="tel"
              name="number"
              value={formData.number}
              onChange={handleChange}
              placeholder="Enter Number"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Booking Date */}
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">Booking Date*</label>
            <input
              type="date"
              name="bookingDate"
              value={formData.bookingDate}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Preferred Time */}
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">Preferred Time*</label>
            <select
              name="preferredTime"
              value={formData.preferredTime}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              <option value="">Select Time</option>
              {times.map((time, idx) => (
                <option key={idx} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>

          {/* Service */}
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">Service*</label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              <option value="">Select Service</option>
              {services.map((service, idx) => (
                <option key={idx} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>

          {/* City */}
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">Select City*</label>
            <select
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              <option value="">Select City</option>
              {cities.map((city, idx) => (
                <option key={idx} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          {/* Store */}
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">Select Store*</label>
            <select
              name="store"
              value={formData.store}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              <option value="">Select Store</option>
              {stores.map((store, idx) => (
                <option key={idx} value={store}>
                  {store}
                </option>
              ))}
            </select>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center mt-6">
            <button
              type="submit"
              className="bg-[#dc3545] w-full text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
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
  );
};

export default Book_an_Appointment;
