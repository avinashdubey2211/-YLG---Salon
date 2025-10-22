import React, { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";


const Home = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount =
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const images = [
    "https://ylgindia.com/wp-content/uploads/2025/09/new-location-banner-mobile-1.png",
    "https://ylgindia.com/wp-content/uploads/2023/10/21-YLG_Final_High-Res-scaled.jpg",
    "https://ylgindia.com/wp-content/uploads/2023/11/Franchise-banner-Mobile.png",
    "https://ylgindia.com/wp-content/uploads/2023/10/21-YLG_Final_High-Res-scaled.jpg",
    "https://ylgindia.com/wp-content/uploads/2025/09/new-location-banner-mobile-1.png",
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Left Icon */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 z-10"
      >
        <FaChevronLeft size={24} />
      </button>

      {/* Scroll Container */}
      <div
        ref={scrollRef}
        className="flex overflow-x-scroll scroll-smooth w-full h-full scrollbar-hide"
      >
        {images.map((img, index) => (
          <div key={index} className="w-full h-full flex-shrink-0">
            <img
              src={img}
              alt={`slide-${index}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Right Icon */}
      <button
        onClick={() => scroll("right")}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 z-10"
      >
        <FaChevronRight size={24} />
      </button>
    </div>
  );
};

export default Home;
