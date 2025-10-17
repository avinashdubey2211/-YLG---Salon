// import React from "react";

// const blogs = [
//   {
//     id: 1,
//     //Blogs January 28, 2025
//     title: "The Ultimate Skin Care Routine for Healthy, Radiant Skin",
//     img: "https://ylgindia.com/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-28-at-11.04.44-AM-795x1024.jpeg",
//   },
//   {
//     id: 2,
//     //Blogs March 11, 2022
//     title: "Which Serum is Best for Hair?",
//     img: "https://ylgindia.com/wp-content/uploads/2020/06/HairSerum_Feat-795x1024.jpg",
//   },
//   {
//     id: 3,
//     //Health June 20, 2020
//     title: "What are the benefits of home salon?",
//     img: "https://ylgindia.com/wp-content/uploads/2020/06/YLGHome_Feat-795x1024.jpg",
//   },
//   {
//     id: 4,
//     //Hair June 20, 2020
//     title: "Best professional shampoo and conditioner.",
//     img: "https://ylgindia.com/wp-content/uploads/2020/06/HairWash_Feat-795x1024.jpg",
//   },
// ];

// const Blog = () => {
//   return (
//     <div className="py-12 bg-white text-center">
//       <h2 className="text-2xl font-semibold mb-10">Our Blog</h2>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 px-6 md:px-10">
//         {blogs.map((blog) => (
//           <div key={blog.id} className="flex flex-col items-center">
//             <img
//               src={blog.img}
//               alt={blog.title}
//               className="w-[500px] h-[360px] object-cover  mb-4"
//             />
//             <h3 className="text-2xl font-medium">{blog.title}</h3>
//           </div>
//         ))}
//       </div>

//       <div className="flex justify-center mt-12">
//         <button className="bg-gradient-to-r from-pink-500 via-yellow-400 to-green-400 text-white font-semibold py-3 px-8 rounded-full shadow-md hover:scale-105 transition-transform duration-300">
//           VIEW ALL BLOGS
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Blog;



// import React from "react";

// const blogs = [
//   {
//     id: 1,
//     //Blogs January 28, 2025
//     title: "The Ultimate Skin Care Routine for Healthy, Radiant Skin",
//     img: "https://ylgindia.com/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-28-at-11.04.44-AM-795x1024.jpeg",
//     date: "January 28, 2025",
//   },
//   {
//     id: 2,
//     //Blogs March 11, 2022
//     title: "Which Serum is Best for Hair?",
//     img: "https://ylgindia.com/wp-content/uploads/2020/06/HairSerum_Feat-795x1024.jpg",
//     date: "March 11, 2022",
//   },
//   {
//     id: 3,
//     //Health June 20, 2020
//     title: "What are the benefits of home salon?",
//     img: "https://ylgindia.com/wp-content/uploads/2020/06/YLGHome_Feat-795x1024.jpg",
//     date: "June 20, 2020",
//   },
//   {
//     id: 4,
//     //Hair June 20, 2020
//     title: "Best professional shampoo and conditioner.",
//     img: "https://ylgindia.com/wp-content/uploads/2020/06/HairWash_Feat-795x1024.jpg",
//     date: "June 20, 2020",
//   },
// ];

// const Blog = () => {
//   return (
//     <div className="py-12 bg-white text-center">
//       <h2 className="text-2xl font-semibold mb-10">Our Blog</h2>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 px-6 md:px-10">
//         {blogs.map((blog) => (
//           <div key={blog.id} className="flex flex-col items-center">
//             <img
//               src={blog.img}
//               alt={blog.title}
//               className="w-[500px] h-[360px] object-cover mb-2 rounded-lg"
//             />
//             {/* Date/Comment */}
//             <p className="text-sm text-gray-500 mb-2">{blog.date}</p>
//             <h3 className="text-2xl font-medium text-gray-800">{blog.title}</h3>
//           </div>
//         ))}
//       </div>

//       <div className="flex justify-center mt-12">
//         <button className="bg-gradient-to-r from-pink-500 via-yellow-400 to-green-400 text-white font-semibold py-3 px-8 rounded-full shadow-md hover:scale-105 transition-transform duration-300">
//           VIEW ALL BLOGS
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Blog;


import React from "react";

const blogs = [
  {
    id: 1,
    title: "The Ultimate Skin Care Routine for Healthy, Radiant Skin",
    img: "https://ylgindia.com/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-28-at-11.04.44-AM-795x1024.jpeg",
    date: "January 28, 2025",
  },
  {
    id: 2,
    title: "Which Serum is Best for Hair?",
    img: "https://ylgindia.com/wp-content/uploads/2020/06/HairSerum_Feat-795x1024.jpg",
    date: "March 11, 2022",
  },
  {
    id: 3,
    title: "What are the benefits of home salon?",
    img: "https://ylgindia.com/wp-content/uploads/2020/06/YLGHome_Feat-795x1024.jpg",
    date: "June 20, 2020",
  },
  {
    id: 4,
    title: "Best professional shampoo and conditioner.",
    img: "https://ylgindia.com/wp-content/uploads/2020/06/HairWash_Feat-795x1024.jpg",
    date: "June 20, 2020",
  },
];

const Blog = () => {
  return (
    <div className="py-12 bg-white text-center">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-10">
        Our Blog
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10 px-4 sm:px-6 md:px-10">
        {blogs.map((blog) => (
          <div key={blog.id} className="flex flex-col items-center text-center">
            <img
              src={blog.img}
              alt={blog.title}
              className="w-full sm:w-80 md:w-72 lg:w-64 h-64 sm:h-80 md:h-72 lg:h-64 object-cover mb-2 rounded-lg"
            />
            {/* Date */}
            <p className="text-sm sm:text-base text-gray-500 mb-2">{blog.date}</p>
            <h3 className="text-base sm:text-lg md:text-xl lg:text-lg font-medium text-gray-800">
              {blog.title}
            </h3>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <button className="bg-gradient-to-r from-pink-500 via-yellow-400 to-green-400 text-white font-semibold py-2 sm:py-3 px-6 sm:px-8 md:px-10 rounded-full shadow-md hover:scale-105 transition-transform duration-300">
          VIEW ALL BLOGS
        </button>
      </div>
    </div>
  );
};

export default Blog;
