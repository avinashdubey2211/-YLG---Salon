// import React from "react";
// import { FaPhoneAlt, FaClock, FaMapMarkerAlt } from "react-icons/fa";

// const InfoCards = () => {
//   return (
//     <div className="bg-[#fafafa] py-16 px-6 flex flex-col md:flex-row items-center justify-center gap-8">
      
//       {/* CONTACT Card */}
//       <div className="bg-white shadow-md rounded-2xl p-8 w-full md:w-1/3 text-center hover:shadow-lg transition-all duration-300">
//         <div className="flex justify-center mb-4 gap-3">
//           <FaPhoneAlt size={36} className="text-[#e7b300]" />
//                   <h2 className="text-2xl font-semibold mb-4">CONTACT</h2>

//         </div>
//         {/* <h2 className="text-2xl font-semibold mb-4">CONTACT</h2> */}
//         <p className="text-gray-700 mb-2">
//           <strong>Appointments:</strong> 080 693 76767
//         </p>
//         <p className="text-gray-700 mb-2">
//           <strong>Query:</strong> customercare@ylg.co.in
//         </p>
//         <p className="text-gray-700 font-semibold mt-2">LOCATIONS</p>
//         <p className="text-gray-700">Bangalore : 48 Outlets</p>
//         <p className="text-gray-700">Chennai : 6 Outlets</p>
//         <p className="text-gray-700">Gurugram : 1 Outlet</p>
//       </div>

//       {/* HOURS Card */}
//       <div className="bg-white shadow-md rounded-2xl p-8 w-full md:w-1/3 text-center hover:shadow-lg transition-all duration-300">
//         <div className="flex justify-center mb-4 gap-3">
//           <FaClock size={36} className="text-[#e7b300]" />
//                   <h2 className="text-2xl font-semibold mb-4">HOURS</h2>

//         </div>
//         {/* <h2 className="text-2xl font-semibold mb-4">HOURS</h2> */}
//         <p className="text-gray-700 mb-2">
//           <strong>MON – SUN :</strong>
//         </p>
//         <p className="text-gray-700 mb-2">11 AM to 8 PM</p>
//         <p className="text-gray-700 font-semibold mt-2">LOCATIONS</p>
//         <p className="text-gray-700">Bangalore : 48 Outlets</p>
//         <p className="text-gray-700">Chennai : 6 Outlets</p>
//         <p className="text-gray-700">Gurugram : 1 Outlet</p>
//       </div>

//       {/* LOCATIONS Card */}
//       <div className="bg-white shadow-md rounded-2xl p-8 w-full md:w-1/3 text-center hover:shadow-lg transition-all duration-300">
//         <div className="flex justify-center mb-4 gap-3">
//           <FaMapMarkerAlt size={36} className="text-[#e7b300]" />
//                   <h2 className="text-2xl font-semibold mb-4">LOCATIONS</h2>

//         </div>
//         {/* <h2 className="text-2xl font-semibold mb-4">LOCATIONS</h2> */}
//         <p className="text-gray-700 mb-2">Bangalore : 48 Outlets</p>
//         <p className="text-gray-700 mb-2">Chennai : 6 Outlets</p>
//         <p className="text-gray-700 mb-2">Gurugram : 1 Outlet</p>
//         <p className="text-gray-700 mt-4">Visit your nearest YLG Salon today!</p>
//       </div>

//     </div>
//   );
// };

// export default InfoCards;


import React from "react";
import { FaPhoneAlt, FaClock, FaMapMarkerAlt } from "react-icons/fa";

const InfoCards = () => {
  return (
    <div className="bg-[#fafafa] py-16 px-4 sm:px-8 md:px-16 lg:px-24">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {/* CONTACT Card */}
        <div className="bg-white shadow-md rounded-2xl p-6 sm:p-8 text-center hover:shadow-lg transition-all duration-300">
          <div className="flex  items-center justify-center mb-4 gap-3">
            <FaPhoneAlt size={36} className="text-[#e7b300]" />
            <h2 className="text-2xl font-semibold">CONTACT</h2>
          </div>
          <p className="text-gray-700 mb-2">
            <strong>Appointments:</strong> 080 693 76767
          </p>
          <p className="text-gray-700 mb-2">
            <strong>Query:</strong> customercare@ylg.co.in
          </p>
          {/* <p className="text-gray-700 font-semibold mt-2">LOCATIONS</p>
          <p className="text-gray-700">Bangalore : 48 Outlets</p>
          <p className="text-gray-700">Chennai : 6 Outlets</p>
          <p className="text-gray-700">Gurugram : 1 Outlet</p> */}
        </div>

        {/* HOURS Card */}
        <div className="bg-white shadow-md rounded-2xl p-6 sm:p-8 text-center hover:shadow-lg transition-all duration-300">
          <div className="flex  justify-center items-center mb-4 gap-3">
            <FaClock size={36} className="text-[#e7b300]" />
            <h2 className="text-2xl font-semibold">HOURS</h2>
          </div>
          <p className="text-gray-700 mb-2">
            <strong>MON – SUN :</strong>
          </p>
          <p className="text-gray-700 mb-2">11 AM to 8 PM</p>
          {/* <p className="text-gray-700 font-semibold mt-2">LOCATIONS</p>
          <p className="text-gray-700">Bangalore : 48 Outlets</p>
          <p className="text-gray-700">Chennai : 6 Outlets</p>
          <p className="text-gray-700">Gurugram : 1 Outlet</p> */}
        </div>

        {/* LOCATIONS Card */}
        <div className="bg-white shadow-md rounded-2xl p-6 sm:p-8 text-center hover:shadow-lg transition-all duration-300">
          <div className="flex  justify-center items-center mb-4 gap-3">
            <FaMapMarkerAlt size={36} className="text-[#e7b300]" />
            <h2 className="text-2xl font-semibold">LOCATIONS</h2>
          </div>
          <p className="text-gray-700 mb-2">Bangalore : 48 Outlets</p>
          <p className="text-gray-700 mb-2">Chennai : 6 Outlets</p>
          <p className="text-gray-700 mb-2">Gurugram : 1 Outlet</p>
          <p className="text-gray-700 mt-4">Visit your nearest YLG Salon today!</p>
        </div>

      </div>
    </div>
  );
};

export default InfoCards;
