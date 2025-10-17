import React, { useState } from "react";
import { FaPlus,  } from "react-icons/fa";
import { VscClose } from "react-icons/vsc";


const faqs = [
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

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="py-12 px-6 md:px-20 bg-[#ffffff]">
      <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>

      <div className="max-w-4xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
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
  );
};

export default Faq;
