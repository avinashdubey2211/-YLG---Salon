import React from "react";

const products = [
  {
    id: 1,
    name: "Olaplex No.5 Bond Maintenance Conditioner 250ml",
    price: "₹2,950.00",
    img: "https://ylgindia.com/wp-content/uploads/2023/11/5-1-1-600x600.jpg", // replace with your real image
  },
  {
    id: 2,
    name: "Nº.7 Bonding Oil 30ml",
    price: "₹2,960.00",
    img: "https://ylgindia.com/wp-content/uploads/2023/11/7-1-600x600.jpg",
  },
  {
    id: 3,
    name: "LOREAL SERIE EXPERT NUTRIFIER MASQUE 250ML",
    price: "₹820.00",
    img: "https://ylgindia.com/wp-content/uploads/2020/06/12.LOREAL-SERIE-EXPERT-NUTRIFIER-MASQUE-250ML-600x799.jpg",
  },
  {
    id: 4,
    name: "LOREAL MYTHIC OIL RICH OIL 125ML",
    price: "₹1,150.00",
    img: "https://ylgindia.com/wp-content/uploads/2020/07/11.LOREAL-MYTHIC-OIL-RICH-OIL-125ML--600x799.jpg",
  },
  {
    id: 5,
    name: "Olaplex No.3 Hair Perfector 100ml",
    price: "₹2,800.00",
    img: "https://ylgindia.com/wp-content/uploads/2020/07/9.LOREAL-INOA-CARE-MASQUE-200ML-600x799.jpg",
  },
  {
    id: 6,
    name: "Olaplex No.4 Bond Maintenance Shampoo 250ml",
    price: "₹2,950.00",
    img: "https://ylgindia.com/wp-content/uploads/2020/07/5.LOREAL-HAIR-SPA-COLOR-PURE-COND-200ML-600x799.jpg",
  },
  {
    id: 7,
    name: "LOREAL SERIE EXPERT ABSOLUT REPAIR MASK 250ML",
    price: "₹950.00",
    img: "https://ylgindia.com/wp-content/uploads/2020/07/5.LOREAL-HAIR-SPA-COLOR-PURE-COND-200ML-600x799.jpg",
  },
  {
    id: 8,
    name: "LOREAL MYTHIC OIL LIGHT OIL 125ML",
    price: "₹1,250.00",
    img: "https://ylgindia.com/wp-content/uploads/2020/07/5.LOREAL-HAIR-SPA-COLOR-PURE-COND-200ML-600x799.jpg",
  },
];

const ShopEssentials = () => {
  return (
    <div className="py-12 bg-white text-center">
      <h2 className="text-2xl font-semibold mb-10">Shop Essentials</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 px-6 md:px-20">
        {products.map((item) => (
          <div key={item.id} className="flex flex-col items-center">
            <img
              src={item.img}
              alt={item.name}
              className="w-[220px] h-[220px] object-contain mb-4"
            />
            <h3 className="text-sm font-medium mb-1">{item.name}</h3>
            <p className="text-gray-700">{item.price}</p>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-12">
  <button className="bg-gradient-to-r from-pink-500 via-yellow-400 to-green-400 text-white font-semibold py-3 px-8 rounded-full shadow-md hover:scale-105 transition-transform duration-300">
    SHOP ALL
  </button>
</div>

    </div>
  );
};

export default ShopEssentials;
