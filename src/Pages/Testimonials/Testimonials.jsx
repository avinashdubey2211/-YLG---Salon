// import React, { useState } from "react";
// import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

// const testimonials = [
//   {
//     img: "https://ylgindia.com/wp-content/uploads/2024/10/Testi_01jpg-4.jpg",
//     text: [
//       {
//         name: "Akshata",
//         message: "Yes I would definitely go back and try other services that YLG offers.",
//       },
//     ],
//   },
//   {
//     img: "https://ylgindia.com/wp-content/uploads/2024/10/Testi_02-1.jpg",
//     text: [
//       {
//         name: "Akshata",
//         message: "Yes I would definitely go back and try other services that YLG offers.",
//       },
//     ],
//   },
//   {
//     img: "https://ylgindia.com/wp-content/uploads/2024/10/Testi_03-1.jpg",
//     text: [
      
//       {
//         name: "Prekshita",
//         message: "To me, one of the perks of using pedicure service from YLG is that it's very flexible.",
//       },
     
//     ],
//   },
//   {
//     img: "https://ylgindia.com/wp-content/uploads/2024/10/Testi_04-1.jpg",
//     text: [
     
     
//       {
//         name: "Chaitu",
//         message: "The services offered by YLG is very advanced.",
//       },
     
//     ],
//   },
// ];

// const Testimonials = () => {
//   const [current, setCurrent] = useState(0);

//   const prevTestimonial = () => {
//     setCurrent(current === 0 ? testimonials.length - 1 : current - 1);
//   };

//   const nextTestimonial = () => {
//     setCurrent(current === testimonials.length - 1 ? 0 : current + 1);
//   };

//   return (
//     <div className="bg-[#fafafa] py-16 px-6 md:px-16 flex flex-col items-center">
//       <div className="flex flex-col md:flex-row items-center gap-8 w-full max-w-5xl">
//         {/* Left Image */}
//         <div className="md:w-1/2 flex justify-center">
//           <img
//             src={testimonials[current].img}
//             alt={`Testimonial ${current + 1}`}
//             className="rounded-2xl shadow-lg object-cover w-96 h-96 md:w-[480px] md:h-[450px]"
//           />
//         </div>

//         {/* Right Text + Navigation */}
//         <div className="md:w-1/2 flex flex-col items-center justify-center space-y-6 text-center md:text-center">
//           {/* Section Title for each image */}
//           <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 text-center">
//             Words from our happy clients
//           </h2>

//           {/* Testimonial Message(s) */}
//           {testimonials[current].text.map((t, idx) => (
//             <div key={idx}>
//               <p className="text-2xl sm:text-3xl font-bold text-center text-gray-800">
//                 {t.message}
//               </p>
//               <p className="text-sm text-left mt-1 text-gray-600">- {t.name}</p>
//             </div>
//           ))}

//           {/* Navigation Arrows */}
//           <div className="flex justify-center items-center gap-6 mt-6">
//             <button
//               onClick={prevTestimonial}
//               className="p-3 rounded-full bg-gray-200 hover:bg-gray-300 transition"
//             >
//               <FaArrowLeft />
//             </button>
//             <button
//               onClick={nextTestimonial}
//               className="p-3 rounded-full bg-gray-200 hover:bg-gray-300 transition"
//             >
//               <FaArrowRight />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Testimonials;
import React, { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const testimonials = [
  {
    img: "https://ylgindia.com/wp-content/uploads/2024/10/Testi_01jpg-4.jpg",
    text: [
      {
        name: "Akshata",
        message: "Yes I would definitely go back and try other services that YLG offers.",
      },
    ],
  },
  {
    img: "https://ylgindia.com/wp-content/uploads/2024/10/Testi_02-1.jpg",
    text: [
      {
        name: "Akshata",
        message: "Yes I would definitely go back and try other services that YLG offers.",
      },
    ],
  },
  {
    img: "https://ylgindia.com/wp-content/uploads/2024/10/Testi_03-1.jpg",
    text: [
      
      {
        name: "Prekshita",
        message: "To me, one of the perks of using pedicure service from YLG is that it's very flexible.",
      },
     
    ],
  },
  {
    img: "https://ylgindia.com/wp-content/uploads/2024/10/Testi_04-1.jpg",
    text: [
     
     
      {
        name: "Chaitu",
        message: "The services offered by YLG is very advanced.",
      },
     
    ],
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const prevTestimonial = () => {
    setCurrent(current === 0 ? testimonials.length - 1 : current - 1);
  };

  const nextTestimonial = () => {
    setCurrent(current === testimonials.length - 1 ? 0 : current + 1);
  };

  return (
    <div className="bg-[#fafafa] py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-20 flex flex-col items-center">
      <div className="flex flex-col md:flex-row items-center gap-8 w-full max-w-6xl">
        {/* Left Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={testimonials[current].img}
            alt={`Testimonial ${current + 1}`}
            className="rounded-2xl shadow-lg object-cover w-64 sm:w-72 md:w-80 lg:w-96 h-64 sm:h-72 md:h-80 lg:h-96"
          />
        </div>

        {/* Right Text + Navigation */}
        <div className="md:w-1/2 flex flex-col items-center justify-center space-y-4 sm:space-y-6 text-center md:text-left">
          {/* Section Title */}
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold mb-2 text-center md:text-left">
            Words from our happy clients
          </h2>

          {/* Testimonial Message */}
          {testimonials[current].text.map((t, idx) => (
            <div key={idx}>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-gray-800 mb-2">
                "{t.message}"
              </p>
              <p className="text-sm sm:text-base md:text-base lg:text-base text-gray-600 text-right md:text-left">
                - {t.name}
              </p>
            </div>
          ))}

          {/* Navigation Arrows */}
          <div className="flex justify-center md:justify-start items-center gap-4 sm:gap-6 mt-4">
            <button
              onClick={prevTestimonial}
              className="p-2 sm:p-3 rounded-full bg-gray-200 hover:bg-gray-300 transition"
            >
              <FaArrowLeft size={9} className="sm:size-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="p-2 sm:p-3 rounded-full bg-gray-200 hover:bg-gray-300 transition"
            >
              <FaArrowRight size={9} className="sm:size-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
