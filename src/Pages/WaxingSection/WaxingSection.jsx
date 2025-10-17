// import React, { useEffect } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";

// const WaxingSection = () => {
//   useEffect(() => {
//     AOS.init({ duration: 1000, once: true });
//   }, []);

//   return (
//     <div
//       className="bg-cover bg-center bg-no-repeat text-white py-24 px-8 md:px-20 flex items-center min-h-[80vh]"
//       style={{
//         backgroundImage:
//           "url('https://ylgindia.com/wp-content/uploads/2024/10/Waxing.jpg')",
//         backgroundAttachment: "fixed", // 👈 gives a smooth parallax-like effect
//       }}
//     >
//       <div
//         className="max-w-xl bg-black/50 p-6 rounded-2xl"
//         data-aos="fade-up" // 👈 animation trigger
//       >
//         {/* Title */}
//         <h1 className="text-4xl font-bold mb-4">
//           A Brazillian reasons to ditch the razor.
//         </h1>

//         {/* Description */}
//         <p className="text-lg mb-8 leading-relaxed">
//           At YLG, we do away from the usual sugar wax, which burns the skin. We
//           give you a waxing experience that is hygienic, practically painless and
//           luxurious.
//         </p>

//         {/* Button */}
//         <button className="bg-gradient-to-r from-pink-500 via-yellow-400 to-green-400 text-white font-semibold py-3 px-8 rounded-full shadow-md hover:scale-105 transition-transform duration-300">
//           VIEW SERVICE MENU
//         </button>
//       </div>
//     </div>
//   );
// };

// export default WaxingSection;


import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const WaxingSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div
      className="bg-cover bg-center bg-no-repeat text-white flex items-center justify-start min-h-[80vh] px-4 sm:px-8 md:px-16 lg:px-24 py-16 sm:py-20"
      style={{
        backgroundImage:
          "url('https://ylgindia.com/wp-content/uploads/2024/10/Waxing.jpg')",
        backgroundAttachment: "fixed",
      }}
    >
      <div
        className="bg-black/50 p-4 sm:p-6 md:p-8 rounded-2xl max-w-full sm:max-w-lg md:max-w-xl lg:max-w-2xl"
        data-aos="fade-up"
      >
        {/* Title */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-snug">
          A Brazillian reasons to ditch the razor.
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-base md:text-lg mb-8 leading-relaxed">
          At YLG, we do away from the usual sugar wax, which burns the skin. We
          give you a waxing experience that is hygienic, practically painless and
          luxurious.
        </p>

        {/* Button */}
        <button className="bg-gradient-to-r from-pink-500 via-yellow-400 to-green-400 text-white font-semibold text-sm sm:text-base py-2 sm:py-3 px-6 sm:px-8 rounded-full shadow-md hover:scale-105 transition-transform duration-300">
          VIEW SERVICE MENU
        </button>
      </div>
    </div>
  );
};

export default WaxingSection;
