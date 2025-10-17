// import React, { useState } from "react";


// import { FaPlus,  } from "react-icons/fa";
// import { VscClose } from "react-icons/vsc";


// const faq = [
//   {
//     question: "What makes YLG the best salon in Bangalore for hair and skincare?",
//     answer:
//       "YLG stands out as the best salon in Bangalore due to its skilled professionals, hygienic environment, and wide range of services for both men and women. Whether you're looking for hair styling for women, skin brightening facials, or painless waxing, we offer everything under one roof. Our expert staff ensures each treatment is tailored to your unique needs, making YLG a premium salon in Bangalore you can trust.",
//   },
//   {
//     question: "Do you offer professional hair spa treatments?",
//     answer:
//       "Yes, we do. At YLG, our hair spa treatments go beyond routine care—they're a rejuvenating ritual. Each session is thoughtfully tailored to address concerns like dryness, frizz, or damage, using high-performance products and expert techniques. Designed to restore vitality and elevate your hair’s natural beauty, our spa experience offers the perfect blend of indulgence and transformation.",
//   },
//   {
//     question: "Can I book premium salon services online at YLG?",
//     answer: "Absolutely. Booking a session at YLG is fast and easy through our website. As a premium salon in Bangalore, we offer convenient scheduling for all our services—be it a trendy haircut for women, manicure and pedicure, or painless waxing. You can choose your preferred time, location, and stylist online. YLG makes beauty services seamless and accessible at the best haircare and skincare salon in Bangalore.",
//   },
//   {
//     question: "What are your top services for women at YLG?",
//     answer: "YLG offers a full range of services tailored for modern women, including hair styling for women, hair coloring, skin brightening facial treatments, sensitive skin waxing, and hand spa treatments. We also provide bridal facial packages and pre-bridal packages to help you look flawless on your big day. Whether it’s daily grooming or a special event, YLG is the trusted hair salon for women in Bangalore.",
//   },
//   {
//     question: "Are YLG’s waxing services suitable for sensitive skin?",
//     answer: "Yes. YLG specializes in gentle and painless waxing options, including Brazilian waxing (painless) and sensitive skin waxing. Our dermatologically tested products and expert techniques ensure minimal irritation, making the experience smooth and comfortable. Whether you have sensitive skin or are waxing for the first time, YLG provides salon-grade care that’s trusted across Bangalore. We’re proud to be a premium salon in Bangalore for all skin types.",
//   },
//   {
//     question: "Do you offer bridal and pre-bridal beauty packages?",
//     answer: "Yes, YLG offers thoughtfully curated pre-bridal packages and bridal facial packages to meet all your beauty needs before the big day. These include hair spa treatments, skin brightening facials, manicure and pedicure, and painless waxing. With expert professionals and customized care, YLG ensures you look radiant and confident. We are the preferred choice for bridal beauty services among those seeking the best salon in Bangalore.",
//   },
//   {
//     question: "What kind of haircuts and styling services are available for women?",
//     answer: "YLG offers a variety of trendy haircuts for women, guided by professional stylists who understand your face shape and style preferences. We’re known for offering the best haircut for women in Bangalore, along with expert hair styling for women. Whether you're after a simple trim, bold bob, or a layered makeover, YLG ensures salon-finish looks at every visit. We’re a trusted hair salon for women across the city.",
//   },
//   {
//     question: "Are there services available for men at YLG too?",
//     answer: "Definitely. YLG is not just for women, we also offer top-notch grooming as a men’s salon in Bangalore. Our services include hair styling for men, skincare treatments, facials, and waxing. Whether it's a professional haircut or a skin refresh, men enjoy the same premium service quality. As the best haircare and skincare salon in Bangalore, we’re committed to looking after every client, regardless of gender.",
//   },
//   {
//     question: "How does YLG maintain hygiene and quality across all its branches?",
//     answer: "YLG follows strict hygiene protocols, making it one of the most trusted names among premium salons in Bangalore. We sterilize tools, use single-use products where necessary, and train our staff in best hygiene practices. Whether you visit for hair coloring for women, facial services, or hand spa treatments, we ensure a safe, clean, and relaxing experience. It’s why YLG is known as the best salon in Bangalore.",
//   },
//   {
//     question: "Which facial services are ideal for dull or tired skin?",
//     answer: "If your skin looks tired or dull, YLG’s skin brightening facial is the perfect solution. We offer some of the best facial services in Bangalore, including specialized bridal facial packages for upcoming weddings or special events. Our facials use high-quality products that hydrate and rejuvenate. Whether you’re prepping for a big occasion or just refreshing your glow, visit YLG’s haircare and skincare salon in Bangalore.",
//   },
// ];
// const  Service_Menu_Page = () => {

//      const [openIndex, setOpenIndex] = useState(null);
    
//       const toggleFAQ = (index) => {
//         setOpenIndex(openIndex === index ? null : index);
//       };



//   return (
// <>
//     <div
//       className="w-full h-[400px] md:h-[500px] lg:h-[600px] relative bg-cover bg-center"
//       style={{ backgroundImage: "url('https://ylgindia.com/wp-content/uploads/2023/03/Luxury_Lift.jpg')" }}
//     >
//       {/* Overlay for better text visibility */}
//       <div className="absolute inset-0  bg-opacity-30"></div>

//       {/* Text on upper-left */}
//       <div className="absolute top-8 left-8 md:top-12 md:left-12 py-20 lg:top-16 lg:left-16">
//         <h1 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold leading-snug">
//           Give your hair <br /> a luxurious lift.
//         </h1>
//       </div>
//     </div>

//     <div className=' px-20 py-20'>
//         <p className="text-gray-800 text-base md:text-lg lg:text-xl leading-relaxed">
//   No more <span className="text-yellow-500 font-semibold">dull, weak & breakable hair</span> for you with YLG! Get the <span className="text-pink-500 font-semibold">shine and lustre</span> back with our revolutionary <span className="text-green-500 font-semibold">Light Therapy Hair Spa</span> services. By using <span className="text-blue-500 font-semibold">low intensity red and blue light</span> to target hair follicles at the root level to enhance growth of <span className="text-purple-500 font-semibold">shining tresses</span>, these hair spas are the perfect hair therapy!<br /><br />
//   These spas are the <span className="text-pink-500 font-semibold">facials of the hair</span>!
// </p>

//     </div>


//     <div className="py-16 px-6 bg-white text-center">
//       {/* Title */}
//       <h2 className="text-3xl md:text-4xl font-bold mb-10 text-gray-800">
//         Hair Care / SPA Menu
//       </h2>

//       {/* Two Columns */}
//       <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8 text-left">
//         {/* First Column */}
//         <div className="flex flex-col gap-6">
//           <p className="text-gray-700 text-lg">Anti-hairfall Treatment</p>
//           <p className="text-gray-700 text-lg">Luxury Signature Hair Spa</p>
//           <p className="text-gray-700 text-lg">Keratin Straight Care Treatment</p>
//           <p className="text-gray-700 text-lg">Very Oily Scalp Treatment</p>
//           <p className="text-gray-700 text-lg">Oily Scalp Treatment</p>
//         </div>

//         {/* Second Column */}
//         <div className="flex flex-col gap-6">
//                   <p className="text-gray-700 text-lg">Anti-dandruff Treatment</p>

//           <p className="text-gray-700 text-lg">Magic Mythic Argon Oil</p>
//           <p className="text-gray-700 text-lg">Gold Spa</p>
//           <p className="text-gray-700 text-lg">Nutri Hair Spa</p>
//           <p className="text-gray-700 text-lg">Colorcare Treatment</p>
//           <p className="text-gray-700 text-lg">YLG Signature Hair Spa</p>
//         </div>
//       </div>
//     </div>


//      {/* ADD ON Title */}
//       <h3 className="text-2xl md:text-3xl text-center  font-semibold mb-6 text-gray-800">
//         ADD ON
//       </h3>

//       {/* Add On Items */}
//     <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-4 text-gray-700 text-lg">
//   {/* First row */}
//   <p className="px-4 py-2">Purifying Concentrate</p>
//   <p className="px-4 py-2">Chromosteam</p>

//   {/* Second row */}
//   <div className="w-full flex justify-center">
//     <p className="px-4 py-2">Head Massage</p>
//   </div>
// </div>
     

//      <div className="flex flex-col lg:flex-row max-w-7xl mx-auto p-8 gap-8">
//   {/* Left Section - Treatments */}
//   <div className="w-full lg:w-1/2 space-y-6">
//     {/* PROFIBER */}
//     <div>
//       <h2 className="text-2xl font-bold mb-2">
//         PROFIBER (Rectify/Restore/Reconstruct)
//       </h2>
//       <p>
//         Repair damaged hair for good with this hair spa. It instantly regenerates the hair,
//         intensely restructures it and strengthens the hair cortex along with cuticle resurfacing.
//       </p>
//     </div>

//     {/* YLG Signature */}
//     <div>
//       <h2 className="text-2xl font-bold mb-2">YLG Signature</h2>
//       <p>
//         This treatment makes hair smooth and restores porosity for chemically treated and
//         pollution-damaged hair. This treatment has oil smooth complex containing Linen Oil
//         that protects hair against further damage.
//       </p>
//     </div>

//     {/* YLG Gold */}
//     <div>
//       <h2 className="text-xl font-semibold mb-2">YLG Gold</h2>
//       <p>
//         With the goodness of Lactic acid, AHA Lipid Guard and Citric Acid this spa repairs
//         the hair, replacing lost nutrients and balancing the hair composition.
//       </p>
//     </div>

//     {/* YLG Keratin Straight Care Treatment */}
//     <div>
//       <h2 className="text-2xl font-bold mb-2">YLG Keratin Straight Care Treatment</h2>
//       <p>
//         Prokeratin + Incell together work their magic to strengthen the hair while botanical
//         extract and Quaternium 87 soothe the scalp in this spa.
//       </p>
//     </div>

//     {/* Intensive Shine Treatment */}
//     <div>
//       <h2 className="text-2xl font-bold mb-2">Intensive Shine Treatment</h2>
//       <p>
//         This treatment gives a glorious and instant shine to hair. YLG guarantees immediate
//         results. It gives a healthy resurfacing to the hair while adding brilliant radiance.
//       </p>
//     </div>
//   </div>

//   {/* Right Section - Image */}
//   <div
//     className="w-full lg:w-1/2 bg-cover bg-center rounded-lg h-[600px]"
//     style={{
//       backgroundImage: "url('https://ylgindia.com/wp-content/uploads/2023/03/Hair_Spa.jpg')",
//     }}
//   ></div>
// </div>

// {/* FAQ */}
//         <div className="py-12 px-6 md:px-20 bg-[#ffffff]">
//             <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
      
//             <div className="max-w-4xl mx-auto space-y-4">
//               {faq.map((faq, index) => (
//                 <div key={index} className="border-t border-b border-gray-400 overflow-hidden">
//                   <button
//                     onClick={() => toggleFAQ(index)}
//                     className="w-full flex justify-between items-center px-6 py-4 bg-[#ffffff] hover:bg-[#ebe5e5] transition"
//                   >
//                     <span className="text-lg font-medium text-left">{faq.question}</span>
//                     <span>{openIndex === index ? <VscClose className="text-2xl  font-bold" /> : <FaPlus />}</span>
//                   </button>
//                   {openIndex === index && (
//                     <div className="px-6 py-4 text-gray-900 text-sm sm:text-base bg-white">
//                       {faq.answer}
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>

// </>  )
// }

// export default  Service_Menu_Page



import React, { useState } from "react";
import { FaPlus,  } from "react-icons/fa";
import { VscClose } from "react-icons/vsc";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";


const faq = [
  {
    question: "What makes YLG the best salon in Bangalore for hair and skincare?",
    answer:
      "YLG stands out as the best salon in Bangalore due to its skilled professionals, hygienic environment, and wide range of services for both men and women. Whether you're looking for hair styling for women, skin brightening facials, or painless waxing, we offer everything under one roof. Our expert staff ensures each treatment is tailored to your unique needs, making YLG a premium salon in Bangalore you can trust.",
  },
  {
    question: "Do you offer professional hair spa treatments?",
    answer:
      "Yes, we do. At YLG, our hair spa treatments go beyond routine care—they're a rejuvenating ritual. Each session is thoughtfully tailored to address concerns like dryness, frizz, or damage, using high-performance products and expert techniques. Designed to restore vitality and elevate your hair’s natural beauty, our spa experience offers the perfect blend of indulgence and transformation.",
  },
  {
    question: "Can I book premium salon services online at YLG?",
    answer: "Absolutely. Booking a session at YLG is fast and easy through our website. As a premium salon in Bangalore, we offer convenient scheduling for all our services—be it a trendy haircut for women, manicure and pedicure, or painless waxing. You can choose your preferred time, location, and stylist online. YLG makes beauty services seamless and accessible at the best haircare and skincare salon in Bangalore.",
  },
  {
    question: "What are your top services for women at YLG?",
    answer: "YLG offers a full range of services tailored for modern women, including hair styling for women, hair coloring, skin brightening facial treatments, sensitive skin waxing, and hand spa treatments. We also provide bridal facial packages and pre-bridal packages to help you look flawless on your big day. Whether it’s daily grooming or a special event, YLG is the trusted hair salon for women in Bangalore.",
  },
  {
    question: "Are YLG’s waxing services suitable for sensitive skin?",
    answer: "Yes. YLG specializes in gentle and painless waxing options, including Brazilian waxing (painless) and sensitive skin waxing. Our dermatologically tested products and expert techniques ensure minimal irritation, making the experience smooth and comfortable. Whether you have sensitive skin or are waxing for the first time, YLG provides salon-grade care that’s trusted across Bangalore. We’re proud to be a premium salon in Bangalore for all skin types.",
  },
  {
    question: "Do you offer bridal and pre-bridal beauty packages?",
    answer: "Yes, YLG offers thoughtfully curated pre-bridal packages and bridal facial packages to meet all your beauty needs before the big day. These include hair spa treatments, skin brightening facials, manicure and pedicure, and painless waxing. With expert professionals and customized care, YLG ensures you look radiant and confident. We are the preferred choice for bridal beauty services among those seeking the best salon in Bangalore.",
  },
  {
    question: "What kind of haircuts and styling services are available for women?",
    answer: "YLG offers a variety of trendy haircuts for women, guided by professional stylists who understand your face shape and style preferences. We’re known for offering the best haircut for women in Bangalore, along with expert hair styling for women. Whether you're after a simple trim, bold bob, or a layered makeover, YLG ensures salon-finish looks at every visit. We’re a trusted hair salon for women across the city.",
  },
  {
    question: "Are there services available for men at YLG too?",
    answer: "Definitely. YLG is not just for women, we also offer top-notch grooming as a men’s salon in Bangalore. Our services include hair styling for men, skincare treatments, facials, and waxing. Whether it's a professional haircut or a skin refresh, men enjoy the same premium service quality. As the best haircare and skincare salon in Bangalore, we’re committed to looking after every client, regardless of gender.",
  },
  {
    question: "How does YLG maintain hygiene and quality across all its branches?",
    answer: "YLG follows strict hygiene protocols, making it one of the most trusted names among premium salons in Bangalore. We sterilize tools, use single-use products where necessary, and train our staff in best hygiene practices. Whether you visit for hair coloring for women, facial services, or hand spa treatments, we ensure a safe, clean, and relaxing experience. It’s why YLG is known as the best salon in Bangalore.",
  },
  {
    question: "Which facial services are ideal for dull or tired skin?",
    answer: "If your skin looks tired or dull, YLG’s skin brightening facial is the perfect solution. We offer some of the best facial services in Bangalore, including specialized bridal facial packages for upcoming weddings or special events. Our facials use high-quality products that hydrate and rejuvenate. Whether you’re prepping for a big occasion or just refreshing your glow, visit YLG’s haircare and skincare salon in Bangalore.",
  },
];
const  Service_Menu_Page = () => {

     const [openIndex, setOpenIndex] = useState(null);
    
      const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
      };



  return (
<>
   <div
  className="w-full h-[60vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] relative bg-cover bg-center"
  style={{
    backgroundImage:
      "url('https://ylgindia.com/wp-content/uploads/2023/03/Luxury_Lift.jpg')",
  }}
>
  {/* Overlay for better text visibility */}
  <div className="absolute inset-0 bg-opacity-30"></div>

  {/* Text */}
  <div className="absolute inset-0 flex items-center justify-center md:justify-start md:pl-8 lg:pl-16">
    <h1 className="text-white text-2xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-snug text-center md:text-left">
      Give your hair <br /> a luxurious lift.
    </h1>
  </div>
</div>

<div className="px-4 sm:px-6 md:px-16 lg:px-20 py-8 sm:py-12 md:py-16 lg:py-20">
  <p className="text-gray-800 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed sm:leading-relaxed md:leading-relaxed lg:leading-relaxed text-justify">
    No more <span className="text-yellow-500 font-semibold">dull, weak & breakable hair</span> for you with YLG! Get the <span className="text-pink-500 font-semibold">shine and lustre</span> back with our revolutionary <span className="text-green-500 font-semibold">Light Therapy Hair Spa</span> services. By using <span className="text-blue-500 font-semibold">low intensity red and blue light</span> to target hair follicles at the root level to enhance growth of <span className="text-purple-500 font-semibold">shining tresses</span>, these hair spas are the perfect hair therapy!
    <br /><br />
    These spas are the <span className="text-pink-500 font-semibold">facials of the hair</span>!
  </p>
</div>


<div className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-16 lg:px-20 bg-white text-center">
  {/* Title */}
  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-10 text-gray-800">
    Hair Care / SPA Menu
  </h2>

  {/* Two Columns */}
  <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 md:gap-10 text-left">
    {/* First Column */}
    <div className="flex flex-col gap-4 sm:gap-6">
      <p className="text-gray-700 text-base sm:text-lg md:text-lg lg:text-xl">Anti-hairfall Treatment</p>
      <p className="text-gray-700 text-base sm:text-lg md:text-lg lg:text-xl">Luxury Signature Hair Spa</p>
      <p className="text-gray-700 text-base sm:text-lg md:text-lg lg:text-xl">Keratin Straight Care Treatment</p>
      <p className="text-gray-700 text-base sm:text-lg md:text-lg lg:text-xl">Very Oily Scalp Treatment</p>
      <p className="text-gray-700 text-base sm:text-lg md:text-lg lg:text-xl">Oily Scalp Treatment</p>
    </div>

    {/* Second Column */}
    <div className="flex flex-col gap-4 sm:gap-6">
      <p className="text-gray-700 text-base sm:text-lg md:text-lg lg:text-xl">Anti-dandruff Treatment</p>
      <p className="text-gray-700 text-base sm:text-lg md:text-lg lg:text-xl">Magic Mythic Argon Oil</p>
      <p className="text-gray-700 text-base sm:text-lg md:text-lg lg:text-xl">Gold Spa</p>
      <p className="text-gray-700 text-base sm:text-lg md:text-lg lg:text-xl">Nutri Hair Spa</p>
      <p className="text-gray-700 text-base sm:text-lg md:text-lg lg:text-xl">Colorcare Treatment</p>
      <p className="text-gray-700 text-base sm:text-lg md:text-lg lg:text-xl">YLG Signature Hair Spa</p>
    </div>
  </div>
</div>

     {/* ADD ON Title */}
      <h3 className="text-2xl md:text-3xl text-center  font-semibold mb-6 text-gray-800">
        ADD ON
      </h3>

      {/* Add On Items */}
    <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-4 text-gray-700 text-lg">
  {/* First row */}
  <p className="px-4 py-2">Purifying Concentrate</p>
  <p className="px-4 py-2">Chromosteam</p>

  {/* Second row */}
  <div className="w-full flex justify-center">
    <p className="px-4 py-2">Head Massage</p>
  </div>
</div>
     
<div className="flex flex-col lg:flex-row max-w-7xl mx-auto p-4 sm:p-6 md:p-8 gap-8">
  {/* Left Section - Treatments */}
  <div className="w-full lg:w-1/2 space-y-6">
    {/* PROFIBER */}
    <div>
      <h2 className="text-xl sm:text-2xl md:text-2xl font-bold mb-2">
        PROFIBER (Rectify/Restore/Reconstruct)
      </h2>
      <p className="text-sm sm:text-base md:text-base lg:text-lg">
        Repair damaged hair for good with this hair spa. It instantly regenerates the hair,
        intensely restructures it and strengthens the hair cortex along with cuticle resurfacing.
      </p>
    </div>

    {/* YLG Signature */}
    <div>
      <h2 className="text-xl sm:text-2xl md:text-2xl font-bold mb-2">YLG Signature</h2>
      <p className="text-sm sm:text-base md:text-base lg:text-lg">
        This treatment makes hair smooth and restores porosity for chemically treated and
        pollution-damaged hair. This treatment has oil smooth complex containing Linen Oil
        that protects hair against further damage.
      </p>
    </div>

    {/* YLG Gold */}
    <div>
      <h2 className="text-lg sm:text-xl md:text-xl font-semibold mb-2">YLG Gold</h2>
      <p className="text-sm sm:text-base md:text-base lg:text-lg">
        With the goodness of Lactic acid, AHA Lipid Guard and Citric Acid this spa repairs
        the hair, replacing lost nutrients and balancing the hair composition.
      </p>
    </div>

    {/* YLG Keratin Straight Care Treatment */}
    <div>
      <h2 className="text-xl sm:text-2xl md:text-2xl font-bold mb-2">YLG Keratin Straight Care Treatment</h2>
      <p className="text-sm sm:text-base md:text-base lg:text-lg">
        Prokeratin + Incell together work their magic to strengthen the hair while botanical
        extract and Quaternium 87 soothe the scalp in this spa.
      </p>
    </div>

    {/* Intensive Shine Treatment */}
    <div>
      <h2 className="text-xl sm:text-2xl md:text-2xl font-bold mb-2">Intensive Shine Treatment</h2>
      <p className="text-sm sm:text-base md:text-base lg:text-lg">
        This treatment gives a glorious and instant shine to hair. YLG guarantees immediate
        results. It gives a healthy resurfacing to the hair while adding brilliant radiance.
      </p>
    </div>
  </div>

  {/* Right Section - Image */}
  <div
    className="w-full lg:w-1/2 bg-cover bg-center rounded-lg h-64 sm:h-80 md:h-96 lg:h-[600px]"
    style={{
      backgroundImage: "url('https://ylgindia.com/wp-content/uploads/2023/03/Hair_Spa.jpg')",
    }}
  ></div>
</div>

{/* FAQ */}
        <div className="py-12 px-6 md:px-20 bg-[#ffffff]">
            <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
      
            <div className="max-w-4xl mx-auto space-y-4">
              {faq.map((faq, index) => (
                <div key={index} className="border-t border-b border-gray-400 overflow-hidden">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between items-center px-6 py-4 bg-[#ffffff] hover:bg-[#ebe5e5] transition"
                  >
                    <span className="text-lg font-medium text-left">{faq.question}</span>
                    <span>{openIndex === index ? <VscClose className="text-2xl  font-bold" /> : <FaPlus />}</span>
                  </button>
                  {openIndex === index && (
                    <div className="px-6 py-4 text-gray-900 text-sm sm:text-base bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>


          {/* FOODER */}

            <footer className="bg-[#fbf4f1] text-black py-12 px-6 sm:px-10 md:px-16 lg:px-24">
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

</>  )
}

export default  Service_Menu_Page