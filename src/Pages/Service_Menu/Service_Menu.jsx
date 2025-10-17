import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const services = [
  {
    title: "WAXING",
    img: "https://ylgindia.com/wp-content/uploads/2023/02/YLG_Waxing_60X60.png",
    desc: "Wax everything, from your brows to your toes, and you won’t feel a smidgen of pain.",
  },
  {
    title: "HAIR CUT/COLOR",
    img: "https://ylgindia.com/wp-content/uploads/2023/02/YLG_HairCut_60X60.png",
    desc: "Brows can change it all. Try out styling and tinting your brows and see the difference.",
  },
  {
    title: "HAIR STYLING/SPA",
    img: "https://ylgindia.com/wp-content/uploads/2023/02/YLG_Styling_60X60.png",
    desc: "Stylish hair cuts, gorgeous styling, incredible color services and best hair treatments. Choose your dream service!",
  },
  {
    title: "MANI-PEDI",
    img: "https://ylgindia.com/wp-content/uploads/2023/02/YLG_Mani-Pedi_60x60.png",
    desc: "Complete your service with beautiful makeup and simply be amazing with complete look.",
  },
  {
    title: "FACIALS",
    img: "https://ylgindia.com/wp-content/uploads/2023/02/YLG_Facial_60X60.png",
    desc: "Indulge a little longer with a customized facial to help achieve your skin goals in 60-90 minutes.",
  },
  {
    title: "MEN'S SERVICES",
    img: "https://ylgindia.com/wp-content/uploads/2023/02/YLG_Mens_60X60.png",
    desc: "Looking for the perfect undercut or hairstyle? YLG is your go-to!",
  },
];

const Service_Menu = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const navigate = useNavigate();


  const handleClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-[#fafafa] py-16 px-6 text-center">
      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-800 mb-10">Service Menu</h1>

      {/* Service Icons */}
      <div className="flex flex-wrap justify-center gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="w-40 text-center cursor-pointer"
            onClick={() => handleClick(index)}
          >
            <img
              src={service.img}
              alt={service.title}
              className="mx-auto mb-3 transition-transform duration-300 hover:scale-110"
            />
            <h3 className="font-semibold text-gray-800 mb-1">{service.title}</h3>
            {openIndex === index && (
              <p className="text-sm text-gray-600 transition-all duration-300">
                {service.desc}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Button */}
      <div
                      onClick={() => navigate("/service_menu_page")}

       className="mt-12">
        <button className="bg-gradient-to-r from-pink-500 via-yellow-400 to-green-400 text-white font-semibold py-2 px-6 rounded-full shadow-md hover:scale-105 transition-transform duration-300">
          View Service Menu
        </button>
      </div>
    </div>
  );
};

export default Service_Menu;
