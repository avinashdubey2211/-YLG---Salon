
// import React, { useEffect } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";

// const WaxingSection = () => {
//   useEffect(() => {
//     AOS.init({ duration: 1000, once: true });
//   }, []);

//   return (
//     <div
//       className="bg-cover bg-center bg-no-repeat text-white flex items-center justify-start min-h-[80vh] px-4 sm:px-8 md:px-16 lg:px-24 py-16 sm:py-20"
//       style={{
//         backgroundImage:
//           "url('https://ylgindia.com/wp-content/uploads/2024/10/Waxing.jpg')",
//         backgroundAttachment: "fixed",
//       }}
//     >
//       <div
//         className="bg-black/50 p-4 sm:p-6 md:p-8 rounded-2xl max-w-full sm:max-w-lg md:max-w-xl lg:max-w-2xl"
//         data-aos="fade-up"
//       >
//         {/* Title */}
//         <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-snug">
//           A Brazillian reasons to ditch the razor.
//         </h1>

//         {/* Description */}
//         <p className="text-sm sm:text-base md:text-lg mb-8 leading-relaxed">
//           At YLG, we do away from the usual sugar wax, which burns the skin. We
//           give you a waxing experience that is hygienic, practically painless and
//           luxurious.
//         </p>

//         {/* Button */}
//         <button className="bg-gradient-to-r from-pink-500 via-yellow-400 to-green-400 text-white font-semibold text-sm sm:text-base py-2 sm:py-3 px-6 sm:px-8 rounded-full shadow-md hover:scale-105 transition-transform duration-300">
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
import { useNavigate } from "react-router-dom";


const WaxingSection = () => {
    const navigate = useNavigate();
  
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
        className="bg-black/50 p-4 sm:p-6 md:p-8 lg:p-10 rounded-2xl w-full sm:w-11/12 md:w-10/12 lg:w-2/3 max-w-4xl"
        data-aos="fade-up"
      >
        {/* Title */}
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 leading-snug text-center md:text-left">
          A Brazillian reasons to ditch the razor.
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-6 md:mb-8 leading-relaxed text-center md:text-left">
          At YLG, we do away from the usual sugar wax, which burns the skin. We
          give you a waxing experience that is hygienic, practically painless, and
          luxurious.
        </p>

        {/* Button */}
        <div
          onClick={() => navigate("/notfound")}

         className="flex justify-center md:justify-start">
          <button className="bg-gradient-to-r from-pink-500 via-yellow-400 to-green-400 text-white font-semibold text-sm sm:text-base md:text-lg py-2 sm:py-3 px-6 sm:px-8 md:px-10 rounded-full shadow-md hover:scale-105 transition-transform duration-300">
            VIEW SERVICE MENU
          </button>
        </div>
      </div>
    </div>
  );
};

export default WaxingSection;
