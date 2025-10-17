// import React from "react";

// const offers = [
//   {
//     img: "https://ylgindia.com/wp-content/uploads/2024/10/Hair-1.jpg",
//   },
//   {
//     img: "https://ylgindia.com/wp-content/uploads/2025/02/1740575132437-e2511f28-0421-46ee-8def-b2427d223798_1.jpg",
//   },
//   {
//     img: "https://ylgindia.com/wp-content/uploads/2024/10/Skin-1.jpg",
//   },
// ];

// const Trending_Offers = () => {
//   return (
//     <div className="bg-[#f6ebe7] py-16 px-6 text-center">
//       {/* Title */}
//       <h1 className="text-3xl font-bold text-white mb-10">
//         Trending Offers
//       </h1>

//       {/* Offer Images */}
//      <div className="flex flex-wrap justify-center gap-10">
//   {offers.map((offer, index) => (
//     <div
//       key={index}
//       className="w-[380px] h-[500px] overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
//     >
//       <img
//         src={offer.img}
//         alt={`Offer ${index + 1}`}
//         className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
//       />
//     </div>
//   ))}
// </div>

//     </div>
//   );
// };

// export default Trending_Offers;


import React from "react";

const offers = [
  {
    img: "https://ylgindia.com/wp-content/uploads/2024/10/Hair-1.jpg",
  },
  {
    img: "https://ylgindia.com/wp-content/uploads/2025/02/1740575132437-e2511f28-0421-46ee-8def-b2427d223798_1.jpg",
  },
  {
    img: "https://ylgindia.com/wp-content/uploads/2024/10/Skin-1.jpg",
  },
];

const Trending_Offers = () => {
  return (
    <div className="bg-[#f6ebe7] py-16 px-4 sm:px-8 md:px-16 lg:px-24 text-center">
      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900 mb-10">
        Trending Offers
      </h1>

      {/* Offer Images */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {offers.map((offer, index) => (
          <div
            key={index}
            className="w-full max-w-[380px] h-[500px] overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            <img
              src={offer.img}
              alt={`Offer ${index + 1}`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trending_Offers;
