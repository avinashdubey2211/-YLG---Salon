// import React from "react";
// import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

// const Franchise = () => {
//   const requirements = [
//     {
//       title: "Area",
//       description: "750-1500 sq ft of space (Owned or rented)",
//     },
//     {
//       title: "Location",
//       description:
//         "Located within city/market area on the ground or 1st floor with good frontage (at least 20-40ft)",
//     },
//     {
//       title: "Populated Town",
//       description: "Town with a population of 3 lakh+",
//     },
//     {
//       title: "Easy Access",
//       description: "Parking & Amenities",
//     },
//   ];

//   return (
//     <>
//     <div className="w-full bg-gray-50">
//       {/* Hero Section */}
//       <div className="relative w-full h-64 sm:h-96 md:h-[500px]">
//         <img
//           src="https://ylgindia.com/wp-content/uploads/2023/03/Franchise_Masthead.jpg"
//           alt="Franchise"
//           className="w-full h-full object-cover"
//         />

//         {/* Heading over Image */}
//         <h1 className="absolute top-8 left-8 text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
//           FRANCHISING WITH YLG
//         </h1>

//         {/* Button on Left Center */}
//         <div className="absolute top-1/2 left-8 transform -translate-y-1/2">
//           <button className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-semibold py-3 px-6 rounded-lg w-40 hover:opacity-90 transition">
//             Apply Now
//           </button>
//         </div>
//       </div>

//       {/* Step Section */}
//       <div className="max-w-6xl bg-[#f6ebe7] mx-auto px-4 md:px-16 py-8 text-center">
//         <p className="text-gray-700 text-base md:text-lg">
//           Franchisee partners can enjoy a stable and increasing monthly income from a
//           business that’s not only enjoyable but also highly profitable. Return on
//           investment can be seen as soon as 18 months!! That said, this return can vary
//           from franchise to franchise depending on your location (which city you’re in
//           and where in that city you’re located, etc), capital investment made initially
//           and a few other factors. The most important factor though is your interest and
//           motivation to become a successful business owner.
//         </p>
//       </div>

//       <div className="max-w-6xl bg-[#f6ebe7] mx-auto px-4 md:px-16 py-12 text-center">
//         <div className="flex flex-col md:flex-row justify-center items-start md:items-center gap-6">
//           {/* Step 1 */}
//           <div className="flex-1 p-6 rounded-lg shadow-lg bg-white">
//             <h3 className="font-bold text-lg mb-2">STEP 1</h3>
//             <p className="text-gray-700 text-base">
//               End-to-end complete set up of your YLG salon. From the design to the YLG
//               in-store visuals to providing equipment that YLG uses to our execution
//               style. You’ll have a ready to serve salon!
//             </p>
//           </div>
//           {/* Step 2 */}
//           <div className="flex-1 p-6 rounded-lg shadow-lg bg-white">
//             <h3 className="font-bold text-lg mb-2">STEP 2</h3>
//             <p className="text-gray-700 text-base">
//               Train and certify your staff the YLG way. Every Hair Stylist and Beauty
//               Therapist will be trained in all the services we provide. You’ll have
//               ready-to-serve professionals.
//             </p>
//           </div>
//           {/* Step 3 */}
//           <div className="flex-1 p-6 rounded-lg shadow-lg bg-white">
//             <h3 className="font-bold text-lg mb-2">STEP 3</h3>
//             <p className="text-gray-700 text-base">
//               Product Supply. Supply all the products and services used at a YLG salon.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Franchisee Requirements Section */}
//       <div className="max-w-6xl mx-auto px-4 md:px-16 py-12">
//         <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-10">
//           What does a franchisee partner need to provide?
//         </h2>

//         <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch">
//           {requirements.map((req, idx) => (
//             <div
//               key={idx}
//               className="flex-1 bg-white shadow-lg rounded-lg p-6 text-center hover:shadow-xl transition"
//             >
//               <h3 className="font-bold text-xl mb-2 text-gray-800">{req.title}</h3>
//               <p className="text-gray-700 text-base">{req.description}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//      <div className="max-w-6xl mx-auto px-4 md:px-16 py-12">
//       <div className="flex flex-col md:flex-row items-center gap-8">
//         {/* Left Image */}
//         <div className="md:w-1/2">
//           <img
//             src="https://ylgindia.com/wp-content/uploads/2023/03/About_YLG_04.jpg"
//             alt="About YLG"
//             className="w-full h-[490px] object-cover rounded-lg shadow-lg"
//           />
//         </div>

//         {/* Right Text */}
//         <div className="md:w-1/2 flex flex-col gap-4">
//           <p className="text-gray-800 text-lg md:text-xl font-semibold">
//             At YLG, we do not believe in being just GOOD; we believe in being GREAT! <span className="text-pink-500 font-bold">#YouLookGreat</span>
//           </p>

//           <p className="text-gray-700 text-base md:text-lg">
//             Our Co-founders, Rahul and Vaijayanti Bhalchandra, started the company in 2008 with the intention to create a beauty company that would bring the best from around the world – from practices to products to talent – to its Indian customers.
//           </p>

//           <p className="text-gray-700 text-base md:text-lg">
//             The journey began with laying the foundation for the YLG Institut – a decision that showed their commitment towards education and a long term plan. It was imperative that the professionals who served our clients were trained in world class techniques. Next, they sought the best ingredients and partners from across the globe to curate their products and services. Finally, they spoke to many potential customers to understand expectations and garner feedback and opened their first salon in 2009.
//           </p>

        
//         </div>
//       </div>
//     </div>


//     <div className="max-w-6xl mx-auto px-4 md:px-16 py-12 text-center">
//       {/* Title */}
//       <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4">
//         YLG's USP
//       </h2>

//       {/* Subtitle / Description */}
//       <p className="text-gray-700 text-base md:text-lg">
//         With 12+ successful years of being in the beauty biz, YLG has pioneered in next-gen beauty services.
//       </p>
//       <p className="text-gray-700 text-base md:text-lg mt-2">
//         There are a few things YLG does that no one else can emulate.
//       </p>
//     </div>

//     <div className="max-w-6xl mx-auto px-4 md:px-16 py-12 flex flex-col md:flex-row items-center gap-8">
//       {/* Left Text */}
//       <div className="md:w-1/2 flex flex-col justify-center gap-4">
//         <h3 className="text-2xl font-bold text-gray-800">Next-Gen Painless Waxing</h3>
//         <p className="text-gray-700 text-base md:text-lg">
//           Ask anyone in Bangalore or in the industry about YLG and the first thing they’ll tell you about is our highly coveted Waxing product and service. YLG introduced the most hygienic cartridge waxing with never before seen painless technology to our customers! We were also the first to launch so many waxing flavors!
//         </p>
//       </div>

//       {/* Right Image */}
//       <div className="md:w-1/2">
//         <img
//           src="https://ylgindia.com/wp-content/uploads/2023/03/usp-1-768x499-1.jpeg"
//           alt="Next-Gen Painless Waxing"
//           className="w-full h-auto rounded-lg shadow-lg object-cover"
//         />
//       </div>
//     </div>

//      <div className="max-w-6xl mx-auto px-4 md:px-16 py-12 flex flex-col md:flex-row items-center gap-8">
//       {/* Left Text */}
//       <div className="md:w-1/2 flex flex-col justify-center gap-4">
//         <h3 className="text-2xl font-bold text-gray-800">International Hair Collection</h3>
//         <p className="text-gray-700 text-base md:text-lg">
//           We are the only salon in India to create Fashionable hair looks in association with top International Hairstylists and bring the trendiest style to the Indian woman. Our latest collection – The Indian Browns – takes our Indian hair to a whole new level of #BoldandBeautiful. Take a look at our collections over the years.
//         </p>
//       </div>

//       {/* Right Image */}
//       <div className="md:w-1/2">
//         <img
//           src="https://ylgindia.com/wp-content/uploads/2023/03/usp-3-768x499-1.jpg"
//           alt="International Hair Collection"
//           className="w-full h-auto rounded-lg shadow-lg object-cover"
//         />
//       </div>
//     </div>

//       <div className="max-w-6xl mx-auto px-4 md:px-16 py-12 flex flex-col md:flex-row items-center gap-8">
//       {/* Left Image */}
//       <div className="md:w-1/2">
//         <img
//           src="https://ylgindia.com/wp-content/uploads/2023/03/usp-7-768x499-1.jpg"
//           alt="ELT Facials"
//           className="w-full h-auto rounded-lg shadow-lg object-cover"
//         />
//       </div>

//       {/* Right Text */}
//       <div className="md:w-1/2 flex flex-col justify-center gap-4">
//         <h3 className="text-2xl font-bold text-gray-800">ELT Facials</h3>
//         <p className="text-gray-700 text-base md:text-lg">
//           YLG was the first salon in India to bring European Light Therapy to the country! The red and blue light technology helps with treating your skin in the most innovative and fun way! We’ve also used that learning to create our YLG Signature facials made with our own products.
//         </p>
//       </div>
//     </div>

//      <div className="max-w-6xl mx-auto px-4 md:px-16 py-12 flex flex-col md:flex-row items-center gap-8">
//       {/* Left Image */}
//       <div className="md:w-1/2">
//         <img
//           src="https://ylgindia.com/wp-content/uploads/2023/03/usp-Training_0-2.jpg"
//           alt="YLG Training"
//           className="w-full h-auto rounded-lg shadow-lg object-cover"
//         />
//       </div>

//       {/* Right Text */}
//       <div className="md:w-1/2 flex flex-col justify-center gap-4">
//         <h3 className="text-2xl font-bold text-gray-800">
//           Retraining and Certifying every professional in the YLG Institut
//         </h3>
//         <p className="text-gray-700 text-base md:text-lg">
//           YLG has always believed in the power of education and it has proved itself to our clients and the industry over the years. We have one of the top Institutes in the country where every Beauty Therapist and Hair Stylist is trained and certified the YLG way before they can walk onto the salon floor.
//         </p>
//       </div>
//     </div>


//      <div className="max-w-6xl mx-auto px-4 md:px-16 py-12 flex flex-col md:flex-row items-center gap-8">
//       {/* Left Text */}
//       <div className="md:w-1/2 flex flex-col justify-center gap-4">
//         <h3 className="text-2xl font-bold text-gray-800">
//           Sourcing the best Products from around the world
//         </h3>
//         <p className="text-gray-700 text-base md:text-lg">
//           Our founders search the whole globe and test different ingredients from various countries to introduce the best products at every YLG salon. Every YLGian rests assured of the quality of products expected.
//         </p>
//       </div>

//       {/* Right Image */}
//       <div className="md:w-1/2">
//         <img
//           src="https://ylgindia.com/wp-content/uploads/2023/03/usp-4-768x499-1.jpg"
//           alt="YLG Products"
//           className="w-full h-auto rounded-lg shadow-lg object-cover"
//         />
//       </div>
//     </div>

//      <div className="max-w-6xl mx-auto px-4 md:px-16 py-12 flex justify-center items-center gap-6">
//       <img
//         src="https://ylgindia.com/wp-content/uploads/2023/03/award-4.jpeg"
//         alt="Award 1"
//         className="h-72 md:h-96 object-contain"
//       />
//       <img
//         src="https://ylgindia.com/wp-content/uploads/2023/03/award-3.jpeg"
//         alt="Award 2"
//         className="h-72 md:h-96 object-contain"
//       />
//       <img
//         src="https://ylgindia.com/wp-content/uploads/2023/03/award-1.jpeg"
//         alt="Award 3"
//         className="h-72 md:h-96 object-contain"
//       />
//     </div>
    
//        <div className="max-w-6xl mx-auto px-4 md:px-16 py-12 flex flex-col md:flex-row items-center gap-8">
//       {/* Left Text */}
//       <div className="md:w-1/2">
//         <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
//           Did you know?
//         </h2>
//         <p className="text-gray-700 text-base md:text-lg">
//           YLG Institut of Hair Dressing, Beauty Therapy and Make-up is regarded as one of the top Institutes in the country! We provide many National and International courses and are also PMKVY Certified.
//         </p>
//       </div>

//       {/* Right Image */}
//       <div className="md:w-1/2">
//         <img
//           src="https://ylgindia.com/wp-content/uploads/2023/03/Courses_02.jpg"
//           alt="YLG Courses"
//           className="w-full h-auto rounded-lg shadow-lg"
//         />
//       </div>
//     </div>


//      <div className="bg-gray-50 py-12 px-4 md:px-16 text-center">
//       <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
//         Become Our Partner
//       </h2>
//       <p className="text-gray-700 text-base md:text-lg mb-6">
//         Interested in a YLG Franchise? Drop us a line at{" "}
//         <a
//           href="mailto:franchise@ylg.co.in"
//           className="text-blue-600 underline"
//         >
//           franchise@ylg.co.in
//         </a>{" "}
//         and find out more.
//       </p>
//       <button className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-semibold py-3 px-6 rounded-lg hover:opacity-90 transition">
//         Apply Now
//       </button>
//     </div>


//      <div className="bg-gray-50 py-12 px-4 md:px-16">
//       {/* Title */}
//       <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-6">
//         BEAUTY BUSINESS OVERVIEW
//       </h2>

//       {/* Description */}
//       <p className="text-gray-700 text-base md:text-lg max-w-4xl mx-auto text-center mb-4">
//         Gain a little insight into the beauty business, its positives and why it’s right for you!
//       </p>

//       <p className="text-gray-700 text-base md:text-lg max-w-4xl mx-auto text-center mb-4">
//         Apart from elevating the overall style factor of a person, being in the beauty business brings about a sense of satisfaction which is seldom found in other businesses. It is the perfect way to tap into your inner passion and find out what you love doing.
//       </p>

//       <p className="text-gray-700 text-base md:text-lg max-w-4xl mx-auto text-center">
//         We live in a society where people – men, women and every other gender that people identify themselves as – want to look and feel their best and that is what the beauty business is all about! Salons offer a plethora of services to their clients that affect and create a change in not only their hair & skin, but also their mind.
//       </p>

//       <p className="text-gray-700 text-base md:text-lg max-w-4xl mx-auto text-center mt-6">
//         Below are a few benefits that only successful beauty boutiques can offer to themselves and their clients.
//       </p>
//     </div>

//       <div
//       className="bg-cover bg-center bg-no-repeat text-white flex items-center justify-start min-h-[80vh] px-4 sm:px-8 md:px-16 lg:px-24 py-16 sm:py-20"
//       style={{
//         backgroundImage:
//           "url('https://ylgindia.com/wp-content/uploads/2023/03/Franchise_Team.jpg')",
//         backgroundAttachment: "fixed",
//       }}
//     >
//       <div
//         className=" p-4 sm:p-6 md:p-8 lg:p-10 rounded-2xl w-full sm:w-11/12 md:w-10/12 lg:w-2/3 max-w-4xl"
//       >
//         {/* Title */}
//         <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 leading-snug text-center md:text-left">
          
// Join Our Dream Team
//         </h1>

      
       

//         {/* Button */}
//         <div

//          className="flex justify-center md:justify-start">
//           <button className="bg-gradient-to-r from-pink-500 via-yellow-400 to-green-400 text-white font-semibold text-sm sm:text-base md:text-lg py-2 sm:py-3 px-6 sm:px-8 md:px-10 rounded-full shadow-md hover:scale-105 transition-transform duration-300">
//             VIEW SERVICE MENU
//           </button>
//         </div>
//       </div>
//     </div>

//      <footer className="bg-gray-900 text-white py-12 px-6 sm:px-10 md:px-16 lg:px-24">
//           <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
    
//             {/* Column 1: Logo + Copyright */}
//             <div className="flex flex-col items-center md:items-start space-y-4">
//               <img
//                 src="https://ylgindia.com/wp-content/uploads/2023/02/YLG_LOGO_Small.png"
//                 alt="YLG Logo"
//                 className="w-32"
//               />
//               <p className="text-gray-400 text-sm text-center md:text-left">
//                 © 2022 YLG Salon
//               </p>
//             </div>
    
//             {/* Column 2: Navigation */}
//             <div className="flex flex-col items-center md:items-start space-y-2">
//               <h3 className="font-semibold mb-2 text-lg">Navigation</h3>
//               <a href="#" className="hover:text-yellow-400 transition">Our Story</a>
//               <a href="#" className="hover:text-yellow-400 transition">Shop</a>
//               <a href="#" className="hover:text-yellow-400 transition">Bridal</a>
//               <a href="#" className="hover:text-yellow-400 transition">Institut</a>
//               <a href="#" className="hover:text-yellow-400 transition">Contact</a>
//             </div>
    
//             {/* Column 3: More Links */}
//             <div className="flex flex-col items-center md:items-start space-y-2">
//               <h3 className="font-semibold mb-2 text-lg">Explore</h3>
//               <a href="#" className="hover:text-yellow-400 transition">Gift Cards</a>
//               <a href="#" className="hover:text-yellow-400 transition">Career</a>
//               <a href="#" className="hover:text-yellow-400 transition">Franchise</a>
//               <a href="#" className="hover:text-yellow-400 transition">Blog</a>
//               <a href="#" className="hover:text-yellow-400 transition">Find a Salon</a>
//             </div>
    
//             {/* Column 4: Social Icons */}
//             <div className="flex flex-col items-center md:items-start space-y-2">
//               <h3 className="font-semibold mb-2 text-lg">Follow Us</h3>
//               <div className="flex gap-4">
//                 <a href="#" className="hover:text-yellow-400 transition"><FaFacebookF size={24} /></a>
//                 <a href="#" className="hover:text-yellow-400 transition"><FaInstagram size={24} /></a>
//                 <a href="#" className="hover:text-yellow-400 transition"><FaYoutube size={24} /></a>
//               </div>
//             </div>
    
//           </div>
//         </footer>
//     </>
//   );
// };

// export default Franchise;


import React from "react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

const Franchise = () => {
  const requirements = [
    {
      title: "Area",
      description: "750-1500 sq ft of space (Owned or rented)",
    },
    {
      title: "Location",
      description:
        "Located within city/market area on the ground or 1st floor with good frontage (at least 20-40ft)",
    },
    {
      title: "Populated Town",
      description: "Town with a population of 3 lakh+",
    },
    {
      title: "Easy Access",
      description: "Parking & Amenities",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <div className="relative w-full h-64 sm:h-96 md:h-[500px]">
        <img
          src="https://ylgindia.com/wp-content/uploads/2023/03/Franchise_Masthead.jpg"
          alt="Franchise"
          className="w-full h-full object-cover"
        />
        <h1 className="absolute top-8 left-8 text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
          FRANCHISING WITH YLG
        </h1>
        <div className="absolute top-1/2 left-8 transform -translate-y-1/2">
          <button className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-semibold py-3 px-6 rounded-lg w-40 hover:opacity-90 transition">
            Apply Now
          </button>
        </div>
      </div>

      {/* Step Section */}
      <div className="max-w-6xl bg-[#f6ebe7] mx-auto px-4 md:px-16 py-8 text-center">
        <p className="text-gray-700 text-base md:text-lg">
          Franchisee partners can enjoy a stable and increasing monthly income from a
          business that’s not only enjoyable but also highly profitable. Return on
          investment can be seen as soon as 18 months!! That said, this return can vary
          from franchise to franchise depending on your location, capital investment,
          and motivation to become a successful business owner.
        </p>
      </div>

      <div className="max-w-6xl bg-[#f6ebe7] mx-auto px-4 md:px-16 py-12 text-center">
        <div className="flex flex-col md:flex-row justify-center items-start md:items-center gap-6">
          <div className="flex-1 p-6 rounded-lg shadow-lg bg-white">
            <h3 className="font-bold text-lg mb-2">STEP 1</h3>
            <p className="text-gray-700 text-base">
              End-to-end complete set up of your YLG salon. From the design to the YLG
              in-store visuals to providing equipment that YLG uses to our execution
              style. You’ll have a ready to serve salon!
            </p>
          </div>
          <div className="flex-1 p-6 rounded-lg shadow-lg bg-white">
            <h3 className="font-bold text-lg mb-2">STEP 2</h3>
            <p className="text-gray-700 text-base">
              Train and certify your staff the YLG way. Every Hair Stylist and Beauty
              Therapist will be trained in all the services we provide. You’ll have
              ready-to-serve professionals.
            </p>
          </div>
          <div className="flex-1 p-6 rounded-lg shadow-lg bg-white">
            <h3 className="font-bold text-lg mb-2">STEP 3</h3>
            <p className="text-gray-700 text-base">
              Product Supply. Supply all the products and services used at a YLG salon.
            </p>
          </div>
        </div>
      </div>

      {/* Franchisee Requirements */}
      <div className="max-w-6xl mx-auto px-4 md:px-16 py-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-10">
          What does a franchisee partner need to provide?
        </h2>
        <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch flex-wrap">
          {requirements.map((req, idx) => (
            <div
              key={idx}
              className="flex-1 bg-white shadow-lg rounded-lg p-6 text-center hover:shadow-xl transition"
            >
              <h3 className="font-bold text-xl mb-2 text-gray-800">{req.title}</h3>
              <p className="text-gray-700 text-base">{req.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* About YLG */}
      <div className="max-w-6xl mx-auto px-4 md:px-16 py-12 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <img
            src="https://ylgindia.com/wp-content/uploads/2023/03/About_YLG_04.jpg"
            alt="About YLG"
            className="w-full h-auto object-cover rounded-lg shadow-lg"
          />
        </div>
        <div className="md:w-1/2 flex flex-col gap-4">
          <p className="text-gray-800 text-lg md:text-xl font-semibold">
            At YLG, we do not believe in being just GOOD; we believe in being GREAT!{" "}
            <span className="text-pink-500 font-bold">#YouLookGreat</span>
          </p>
          <p className="text-gray-700 text-base md:text-lg">
            Our Co-founders, Rahul and Vaijayanti Bhalchandra, started the company in
            2008 to bring the best from around the world – from practices to products
            to talent – to its Indian customers.
          </p>
          <p className="text-gray-700 text-base md:text-lg">
            The journey began with laying the foundation for the YLG Institut – a
            decision that showed their commitment towards education and long-term
            planning. They sourced the best ingredients, curated products and services,
            and opened their first salon in 2009.
          </p>
        </div>
      </div>

      {/* USP Sections */}
      <div className="max-w-6xl mx-auto px-4 md:px-16 py-12 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4">
          YLG's USP
        </h2>
        <p className="text-gray-700 text-base md:text-lg">
          With 12+ successful years of being in the beauty biz, YLG has pioneered in
          next-gen beauty services.
        </p>
        <p className="text-gray-700 text-base md:text-lg mt-2">
          There are a few things YLG does that no one else can emulate.
        </p>
      </div>

      {/* USP Sections Left-Right */}
      {[
        {
          title: "Next-Gen Painless Waxing",
          desc: `Ask anyone in Bangalore or in the industry about YLG and the first thing they'll tell you about is our highly coveted Waxing product and service. YLG introduced the most hygienic cartridge waxing with never before seen painless technology to our customers! We were also the first to launch so many waxing flavors!`,
          img: "https://ylgindia.com/wp-content/uploads/2023/03/usp-1-768x499-1.jpeg",
          reverse: false,
        },
        {
          title: "International Hair Collection",
          desc: `We are the only salon in India to create Fashionable hair looks in association with top International Hairstylists and bring the trendiest style to the Indian woman. Our latest collection – The Indian Browns – takes our Indian hair to a whole new level of #BoldandBeautiful. Take a look at our collections over the years.`,
          img: "https://ylgindia.com/wp-content/uploads/2023/03/usp-3-768x499-1.jpg",
          reverse: false,
        },
        {
          title: "ELT Facials",
          desc: `YLG was the first salon in India to bring European Light Therapy to the country! The red and blue light technology helps with treating your skin in the most innovative and fun way! We’ve also used that learning to create our YLG Signature facials made with our own products.`,
          img: "https://ylgindia.com/wp-content/uploads/2023/03/usp-7-768x499-1.jpg",
          reverse: true,
        },
        {
          title: "Retraining and Certifying every professional in the YLG Institut",
          desc: `YLG has always believed in the power of education and it has proved itself to our clients and the industry over the years. We have one of the top Institutes in the country where every Beauty Therapist and Hair Stylist is trained and certified the YLG way before they can walk onto the salon floor.`,
          img: "https://ylgindia.com/wp-content/uploads/2023/03/usp-Training_0-2.jpg",
          reverse: true,
        },
        {
          title: "Sourcing the best Products from around the world",
          desc: `Our founders search the whole globe and test different ingredients from various countries to introduce the best products at every YLG salon. Every YLGian rests assured of the quality of products expected.`,
          img: "https://ylgindia.com/wp-content/uploads/2023/03/usp-4-768x499-1.jpg",
          reverse: false,
        },
      ].map((item, idx) => (
        <div
          key={idx}
          className={`max-w-6xl mx-auto px-4 md:px-16 py-12 flex flex-col ${
            item.reverse ? "md:flex-row-reverse" : "md:flex-row"
          } items-center gap-8`}
        >
          <div className="md:w-1/2">
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-auto rounded-lg shadow-lg object-cover"
            />
          </div>
          <div className="md:w-1/2 flex flex-col justify-center gap-4">
            <h3 className="text-2xl font-bold text-gray-800">{item.title}</h3>
            <p className="text-gray-700 text-base md:text-lg">{item.desc}</p>
          </div>
        </div>
      ))}

      {/* Awards */}
      <div className="max-w-6xl mx-auto px-4 md:px-16 py-12 flex justify-center items-center gap-6 flex-wrap">
        <img
          src="https://ylgindia.com/wp-content/uploads/2023/03/award-4.jpeg"
          alt="Award 1"
          className="h-48 sm:h-72 md:h-96 object-contain"
        />
        <img
          src="https://ylgindia.com/wp-content/uploads/2023/03/award-3.jpeg"
          alt="Award 2"
          className="h-48 sm:h-72 md:h-96 object-contain"
        />
        <img
          src="https://ylgindia.com/wp-content/uploads/2023/03/award-1.jpeg"
          alt="Award 3"
          className="h-48 sm:h-72 md:h-96 object-contain"
        />
      </div>

      {/* Did You Know */}
      <div className="max-w-6xl mx-auto px-4 md:px-16 py-12 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            Did you know?
          </h2>
          <p className="text-gray-700 text-base md:text-lg">
            YLG Institut of Hair Dressing, Beauty Therapy and Make-up is regarded as
            one of the top Institutes in the country! We provide many National and
            International courses and are also PMKVY Certified.
          </p>
        </div>
        <div className="md:w-1/2">
          <img
            src="https://ylgindia.com/wp-content/uploads/2023/03/Courses_02.jpg"
            alt="YLG Courses"
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>
      </div>

      {/* Become Our Partner */}
      <div className="bg-gray-50 py-12 px-4 md:px-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Become Our Partner
        </h2>
        <p className="text-gray-700 text-base md:text-lg mb-6">
          Interested in a YLG Franchise? Drop us a line at{" "}
          <a
            href="mailto:franchise@ylg.co.in"
            className="text-blue-600 underline"
          >
            franchise@ylg.co.in
          </a>{" "}
          and find out more.
        </p>
        <button className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-semibold py-3 px-6 rounded-lg hover:opacity-90 transition">
          Apply Now
        </button>
      </div>

      {/* Beauty Business Overview */}
      <div className="bg-gray-50 py-12 px-4 md:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-6">
          BEAUTY BUSINESS OVERVIEW
        </h2>
        <p className="text-gray-700 text-base md:text-lg max-w-4xl mx-auto text-center mb-4">
          Gain a little insight into the beauty business, its positives and why it’s right for you!
        </p>
        <p className="text-gray-700 text-base md:text-lg max-w-4xl mx-auto text-center mb-4">
          Apart from elevating the overall style factor of a person, being in the beauty business brings about a sense of satisfaction which is seldom found in other businesses. It is the perfect way to tap into your inner passion and find out what you love doing.
        </p>
        <p className="text-gray-700 text-base md:text-lg max-w-4xl mx-auto text-center">
          We live in a society where people – men, women and every other gender that people identify themselves as – want to look and feel their best and that is what the beauty business is all about! Salons offer a plethora of services to their clients that affect and create a change in not only their hair & skin, but also their mind.
        </p>
        <p className="text-gray-700 text-base md:text-lg max-w-4xl mx-auto text-center mt-6">
          Below are a few benefits that only successful beauty boutiques can offer to themselves and their clients.
        </p>
      </div>

      {/* Join Our Dream Team */}
      <div
        className="bg-cover bg-center bg-no-repeat text-white flex items-center justify-start min-h-[80vh] px-4 sm:px-8 md:px-16 lg:px-24 py-16 sm:py-20"
        style={{
          backgroundImage:
            "url('https://ylgindia.com/wp-content/uploads/2023/03/Franchise_Team.jpg')",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="p-4 sm:p-6 md:p-8 lg:p-10 rounded-2xl w-full sm:w-11/12 md:w-10/12 lg:w-2/3 max-w-4xl">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 leading-snug text-center md:text-left">
            Join Our Dream Team
          </h1>
          <div className="flex justify-center md:justify-start">
            <button className="bg-gradient-to-r from-pink-500 via-yellow-400 to-green-400 text-white font-semibold text-sm sm:text-base md:text-lg py-2 sm:py-3 px-6 sm:px-8 md:px-10 rounded-full shadow-md hover:scale-105 transition-transform duration-300">
              VIEW SERVICE MENU
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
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

          <div className="flex flex-col items-center md:items-start space-y-2">
            <h3 className="font-semibold mb-2 text-lg">Navigation</h3>
            <a href="#" className="hover:text-yellow-400 transition">
              Our Story
            </a>
            <a href="#" className="hover:text-yellow-400 transition">
              Shop
            </a>
            <a href="#" className="hover:text-yellow-400 transition">
              Bridal
            </a>
            <a href="#" className="hover:text-yellow-400 transition">
              Institut
            </a>
            <a href="#" className="hover:text-yellow-400 transition">
              Contact
            </a>
          </div>

          <div className="flex flex-col items-center md:items-start space-y-2">
            <h3 className="font-semibold mb-2 text-lg">Explore</h3>
            <a href="#" className="hover:text-yellow-400 transition">
              Gift Cards
            </a>
            <a href="#" className="hover:text-yellow-400 transition">
              Career
            </a>
            <a href="#" className="hover:text-yellow-400 transition">
              Franchise
            </a>
            <a href="#" className="hover:text-yellow-400 transition">
              Blog
            </a>
          </div>

          <div className="flex flex-col items-center md:items-start space-y-4">
            <h3 className="font-semibold mb-2 text-lg">Follow Us</h3>
            <div className="flex gap-4">
              <FaFacebookF className="hover:text-blue-500 cursor-pointer" />
              <FaInstagram className="hover:text-pink-500 cursor-pointer" />
              <FaYoutube className="hover:text-red-500 cursor-pointer" />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Franchise;
