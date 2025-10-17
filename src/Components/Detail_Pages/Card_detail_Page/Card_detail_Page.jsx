
// import React, { useState } from "react";
// import { FaPlus, FaMinus } from "react-icons/fa";

// const Card_detail_Page = () => {
//   const images = [
//     "https://ylgindia.com/wp-content/uploads/2023/11/5-1-1-600x600.jpg",
//     "https://ylgindia.com/wp-content/uploads/2023/11/5-1-1-600x600.jpg",
//     "https://ylgindia.com/wp-content/uploads/2020/05/5200_N4-N5_PDP_N5Claims_1000x-600x600.webp",
//     "https://ylgindia.com/wp-content/uploads/2020/05/5200_N4-N5_PDP_Benefits_304b867f-ccfd-4628-a14c-bdaaaab0917a_1000x-600x600.webp",
//   ];

//   const [mainImg, setMainImg] = useState(images[0]);
//   const [qty, setQty] = useState(1);
//   const [openSection, setOpenSection] = useState(null);

//   const toggleSection = (section) => {
//     setOpenSection(openSection === section ? null : section);
//   };

//   return (
//     <div className="flex flex-col lg:flex-row justify-center items-start gap-10 p-8 max-w-7xl mx-auto">
//       {/* Left Section */}
//       <div className="w-full lg:w-1/2">
//         <img
//           src={mainImg}
//           alt="Main"
//           className="w-full h-[500px] object-contain "
//         />
//         <div className="flex justify-center gap-4 mt-4">
//           {images.slice(1).map((img, i) => (
//             <img
//               key={i}
//               src={img}
//               alt={`thumb-${i}`}
//               onClick={() => setMainImg(img)}
//               className={`w-28 h-28 object-cover cursor-pointer ${
//                 mainImg === img ? "border-black" : "border-gray-300"
//               }`}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Right Section */}
//       <div className="w-full lg:w-1/2">
//         <h1 className="text-3xl font-semibold mb-2">Olaplex No.5 Bond Maintenance Conditioner</h1>
//         <p className="text-lg text-gray-800 mb-4">₹2,950.00</p>

//         {/* Quantity and Add to Bag */}
//         <div className="flex items-center gap-4 mb-6">
//           <div className="flex items-center border px-3 py-2">
//             <button
//               onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
//               className="px-2 text-xl"
//             >
//               −
//             </button>
//             <span className="px-3">{qty}</span>
//             <button onClick={() => setQty(qty + 1)} className="px-2 text-xl">
//               +
//             </button>
//           </div>
//           <button className="bg-black text-white px-6 py-3 font-semibold hover:bg-gray-800 transition">
//             ADD TO BAG
//           </button>
//         </div>

//         {/* Description / Reviews / Info */}
//         <div className="border-t border-gray-300">
//           <div
//             className="flex justify-between items-center py-4 cursor-pointer"
//             onClick={() => toggleSection("desc")}
//           >
//             <span className="font-medium text-gray-800">Description</span>
//             {openSection === "desc" ? <FaMinus /> : <FaPlus />}
//           </div>
//           {openSection === "desc" && (
//             <p className="text-gray-600 text-sm mb-4">
//               This highly concentrated, nourishing conditioner repairs, strengthens,
//               and moisturizes hair prone to damage or dryness. From salon to shower,
//               bestselling No.5 leaves hair smoother and more manageable in minutes.
//               Pair with No.4 for softer, shinier, healthier-looking hair with every wash.
//               Color safe.
//             </p>
//           )}

//           <div
//             className="flex justify-between items-center py-4 cursor-pointer border-t border-gray-300"
//             onClick={() => toggleSection("reviews")}
//           >
//             <span className="font-medium text-gray-800">Reviews (0)</span>
//             {openSection === "reviews" ? <FaMinus /> : <FaPlus />}
//           </div>
//           {openSection === "reviews" && (
// <p className="text-sm text-gray-600">
//   There are no reviews yet.<br />
//   Be the first to review “Olaplex No.5 Bond Maintenance Conditioner 250ml”<br />
//   Your email address will not be published. Required fields are marked *
// </p>
//           )}
//           <div
//             className="flex justify-between items-center py-4 cursor-pointer border-t border-gray-300"
//             onClick={() => toggleSection("info")}
//           >
//             <span className="font-medium text-gray-800">Additional Info</span>
//             {openSection === "info" ? <FaMinus /> : <FaPlus />}
//           </div>
//           {openSection === "info" && (
//             <div className="text-gray-600 text-sm mb-4">
//               <p>SKU: 11540</p>
//               <p>Category: OLAPLEX</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Card_detail_Page;




// import React, { useState } from "react";
// import { FaPlus, FaMinus } from "react-icons/fa";

// const Card_detail_Page = () => {
//   const images = [
//     "https://ylgindia.com/wp-content/uploads/2023/11/5-1-1-600x600.jpg",
//     "https://ylgindia.com/wp-content/uploads/2023/11/5-1-1-600x600.jpg",
//     "https://ylgindia.com/wp-content/uploads/2020/05/5200_N4-N5_PDP_N5Claims_1000x-600x600.webp",
//     "https://ylgindia.com/wp-content/uploads/2020/05/5200_N4-N5_PDP_Benefits_304b867f-ccfd-4628-a14c-bdaaaab0917a_1000x-600x600.webp",
//   ];

//   const [mainImg, setMainImg] = useState(images[0]);
//   const [qty, setQty] = useState(1);
//   const [openSection, setOpenSection] = useState(null);

//   const toggleSection = (section) => {
//     setOpenSection(openSection === section ? null : section);
//   };

//   return (
//   <div className="flex flex-col lg:flex-row justify-center items-start gap-10 p-8 max-w-7xl mx-auto">

//   {/* Left Section */}
//   <div className="w-full lg:w-1/2 max-h-[80vh] overflow-y-scroll">
//     <img
//       src={mainImg}
//       alt="Main"
//       className="w-full h-[500px] object-contain mb-4"
//     />
//     <div className="flex justify-center gap-4">
//       {images.slice(1).map((img, i) => (
//         <img
//           key={i}
//           src={img}
//           alt={`thumb-${i}`}
//           onClick={() => setMainImg(img)}
//           className={`w-28 h-28 object-cover cursor-pointer border ${
//             mainImg === img ? "border-black" : "border-gray-300"
//           }`}
//         />
//       ))}
//     </div>
//   </div>

//   {/* Right Section */}
//   <div className="w-full lg:w-1/2 max-h-[80vh] overflow-y-scroll">
//     <h1 className="text-3xl font-semibold mb-2">Olaplex No.5 Bond Maintenance Conditioner</h1>
//     <p className="text-lg text-gray-800 mb-4">₹2,950.00</p>

//     {/* Quantity and Add to Bag */}
//     <div className="flex items-center gap-4 mb-6">
//       <div className="flex items-center border px-3 py-2">
//         <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)} className="px-2 text-xl">−</button>
//         <span className="px-3">{qty}</span>
//         <button onClick={() => setQty(qty + 1)} className="px-2 text-xl">+</button>
//       </div>
//       <button className="bg-black text-white px-6 py-3 font-semibold hover:bg-gray-800 transition">
//         ADD TO BAG
//       </button>
//     </div>

//     {/* Description / Reviews / Info */}
//     <div className="border-t border-gray-300">
//       <div
//         className="flex justify-between items-center py-4 cursor-pointer"
//         onClick={() => toggleSection("desc")}
//       >
//         <span className="font-medium text-gray-800">Description</span>
//         {openSection === "desc" ? <FaMinus /> : <FaPlus />}
//       </div>
//       {openSection === "desc" && (
//         <p className="text-gray-600 text-sm mb-4">
//           This highly concentrated, nourishing conditioner repairs, strengthens,
//           and moisturizes hair prone to damage or dryness. From salon to shower,
//           bestselling No.5 leaves hair smoother and more manageable in minutes.
//           Pair with No.4 for softer, shinier, healthier-looking hair with every wash.
//           Color safe.
//         </p>
//       )}

//       <div
//         className="flex justify-between items-center py-4 cursor-pointer border-t border-gray-300"
//         onClick={() => toggleSection("reviews")}
//       >
//         <span className="font-medium text-gray-800">Reviews (0)</span>
//         {openSection === "reviews" ? <FaMinus /> : <FaPlus />}
//       </div>
//      {openSection === "reviews" && (
//   <div className="space-y-6">
//     {/* Review notice */}
//     <p className="text-sm text-gray-600">
//       There are no reviews yet.<br />
//       Be the first to review “Olaplex No.5 Bond Maintenance Conditioner 250ml”<br />
//       Your email address will not be published. Required fields are marked *
//     </p>

//     {/* Review Form */}
//     <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow-md">
//       {/* Name + Email on the same line */}
//       <div className="flex flex-col md:flex-row gap-4 mb-4">
//         <input
//           type="text"
//           placeholder="Name"
//           className="flex-1 border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
//         />
//         <input
//           type="email"
//           placeholder="Email"
//           className="flex-1 border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
//         />
//       </div>

//       {/* Message textarea */}
//       <div className="mb-4">
//         <textarea
//           placeholder="Your Review"
//           rows={6}
//           className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500 resize-none"
//         />
//       </div>

//       <button className="bg-yellow-500 text-white px-6 py-3 rounded font-semibold hover:bg-yellow-600 transition">
//         Send Message
//       </button>
//     </div>
//   </div>
// )}


//       <div
//         className="flex justify-between items-center py-4 cursor-pointer border-t border-gray-300"
//         onClick={() => toggleSection("info")}
//       >
//         <span className="font-medium text-gray-800">Additional Info</span>
//         {openSection === "info" ? <FaMinus /> : <FaPlus />}
//       </div>
//       {openSection === "info" && (
//         <div className="text-gray-600 text-sm mb-4">
//           <p>SKU: 11540</p>
//           <p>Category: OLAPLEX</p>
//         </div>
//       )}
//     </div>
//   </div>
// </div>

//   );
// };

// export default Card_detail_Page;



import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { useNavigate } from "react-router-dom";



const Card_detail_Page = () => {
          const navigate = useNavigate();
    



const products = [
  {
    id: 1,
    name: "Olaplex No.5 Bond Maintenance Conditioner 250ml",
    price: "₹2,950.00",
    img: "https://ylgindia.com/wp-content/uploads/2023/11/5-1-1-600x600.jpg",
            path: "/card_detail_page",

  },
  {
    id: 2,
    name: "Nº.7 Bonding Oil 30ml",
    price: "₹2,960.00",
    img: "https://ylgindia.com/wp-content/uploads/2023/11/7-1-600x600.jpg",
            path: "/card_detail_page",

  },
  {
    id: 3,
    name: "OLAPLEX NO.6 BOND SMOOTHER 100ML",
    price: "₹820.00",
    img: "https://ylgindia.com/wp-content/uploads/2024/11/2000_PNG-N6_PDP_IN_3000x3000_d71ab17a-af30-408d-859e-a4b910a441a7_1000x-600x600.webp",
            path: "/card_detail_page",

  },
];
  const images = [
    "https://ylgindia.com/wp-content/uploads/2023/11/5-1-1-600x600.jpg",
    "https://ylgindia.com/wp-content/uploads/2023/11/5-1-1-600x600.jpg",
    "https://ylgindia.com/wp-content/uploads/2020/05/5200_N4-N5_PDP_N5Claims_1000x-600x600.webp",
    "https://ylgindia.com/wp-content/uploads/2020/05/5200_N4-N5_PDP_Benefits_304b867f-ccfd-4628-a14c-bdaaaab0917a_1000x-600x600.webp",
  ];

  const [mainImg, setMainImg] = useState(images[0]);
  const [qty, setQty] = useState(1);
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <>
    <div className="flex flex-col lg:flex-row justify-center items-start gap-8 p-4 lg:p-8 max-w-7xl mx-auto">

      {/* Left Section */}
      <div className="w-full lg:w-1/2 max-h-[80vh] overflow-y-auto">
        <img
          src={mainImg}
          alt="Main"
          className="w-full h-[400px] sm:h-[500px] md:h-[500px] lg:h-[500px] object-contain mb-4"
        />
        <div className="flex justify-center flex-wrap gap-4">
          {images.slice(1).map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`thumb-${i}`}
              onClick={() => setMainImg(img)}
              className={`w-20 sm:w-24 md:w-28 h-20 sm:h-24 md:h-28 object-cover cursor-pointer border ${
                mainImg === img ? "border-black" : "border-gray-300"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-1/2 max-h-[80vh] overflow-y-auto">
        <h1 className="text-2xl sm:text-3xl font-semibold mb-2">
          Olaplex No.5 Bond Maintenance Conditioner
        </h1>
        <p className="text-lg sm:text-xl text-gray-800 mb-4">₹2,950.00</p>

        {/* Quantity and Add to Bag */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center border px-3 py-2">
            <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)} className="px-2 text-xl">−</button>
            <span className="px-3">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="px-2 text-xl">+</button>
          </div>
          <button className="bg-black text-white px-6 py-3 font-semibold hover:bg-gray-800 transition w-full sm:w-auto">
            ADD TO BAG
          </button>
        </div>

        {/* Description / Reviews / Info */}
        <div className="border-t border-gray-300">
          {/* Description */}
          <div
            className="flex justify-between items-center py-4 cursor-pointer"
            onClick={() => toggleSection("desc")}
          >
            <span className="font-medium text-gray-800">Description</span>
            {openSection === "desc" ? <FaMinus /> : <FaPlus />}
          </div>
          {openSection === "desc" && (
            <p className="text-gray-600 text-sm mb-4">
              This highly concentrated, nourishing conditioner repairs, strengthens,
              and moisturizes hair prone to damage or dryness. From salon to shower,
              bestselling No.5 leaves hair smoother and more manageable in minutes.
              Pair with No.4 for softer, shinier, healthier-looking hair with every wash.
              Color safe.
            </p>
          )}

          {/* Reviews */}
          <div
            className="flex justify-between items-center py-4 cursor-pointer border-t border-gray-300"
            onClick={() => toggleSection("reviews")}
          >
            <span className="font-medium text-gray-800">Reviews (0)</span>
            {openSection === "reviews" ? <FaMinus /> : <FaPlus />}
          </div>
          {openSection === "reviews" && (
            <div className="space-y-6">
              {/* Review notice */}
              <p className="text-sm text-gray-600">
                There are no reviews yet.<br />
                Be the first to review “Olaplex No.5 Bond Maintenance Conditioner 250ml”<br />
                Your email address will not be published. Required fields are marked *
              </p>

              {/* Review Form */}
              <div className="max-w-2xl mx-auto p-4 sm:p-6 bg-white rounded shadow-md">
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="Name"
                    className="flex-1 border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="flex-1 border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                </div>
                <div className="mb-4">
                  <textarea
                    placeholder="Your Review"
                    rows={5}
                    className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500 resize-none"
                  />
                </div>
                <button className="bg-yellow-500 text-white px-6 py-3 rounded font-semibold hover:bg-yellow-600 transition w-full sm:w-auto">
                  Send Message
                </button>
              </div>
            </div>
          )}

          {/* Additional Info */}
          <div
            className="flex justify-between items-center py-4 cursor-pointer border-t border-gray-300"
            onClick={() => toggleSection("info")}
          >
            <span className="font-medium text-gray-800">Additional Info</span>
            {openSection === "info" ? <FaMinus /> : <FaPlus />}
          </div>
          {openSection === "info" && (
            <div className="text-gray-600 text-sm mb-4">
              <p>SKU: 11540</p>
              <p>Category: OLAPLEX</p>
            </div>
          )}
        </div>
      </div>
    </div>

    {/* Related products */}
         <div className="py-12 bg-white text-center">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-10">
Related products
      </h2>

      {/* 3-Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 px-4 sm:px-6 md:px-16 lg:px-20">
        {products.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center text-center cursor-pointer hover:shadow-lg transition-shadow duration-300 p-4 rounded-lg border border-gray-100"
            onClick={() => item.path && navigate(item.path)}
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-40 sm:w-44 md:w-48 lg:w-52 h-40 sm:h-44 md:h-48 lg:h-52 object-contain mb-4 rounded-lg"
            />
            <h3 className="text-sm sm:text-base md:text-base lg:text-lg font-medium mb-1">
              {item.name}
            </h3>
            <p className="text-gray-700 text-sm sm:text-base md:text-base lg:text-base">
              {item.price}
            </p>
          </div>
        ))}
      </div>
{/* fooder  */}


    <footer className="bg-[#f6ebe7] text-black py-24 px-6 sm:px-10 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Column 1: Logo + Copyright */}
        <div className="flex flex-col items-center md:items-start space-y-4">
          <img
            src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
            alt="YLG Logo"
            className="w-20"
          />
          <p className="text-black text-sm text-center md:text-left">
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
  <a href="#">
    <FaFacebookF size={24} color="#1877F2" className="hover:text-yellow-400 transition" />
  </a>
  <a href="#">
    <FaInstagram size={24} color="#C13584" className="hover:text-yellow-400 transition" />
  </a>
  <a href="#">
    <FaYoutube size={24} color="#FF0000" className="hover:text-yellow-400 transition" />
  </a>
</div>

        </div>

      </div>
    </footer>
   
     
    </div>
</>
  );
};

export default Card_detail_Page;
