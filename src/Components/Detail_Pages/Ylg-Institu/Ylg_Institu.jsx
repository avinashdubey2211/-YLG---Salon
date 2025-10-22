
// import React, { useState } from "react";

// import { FaPlus,  } from "react-icons/fa";
// import { VscClose } from "react-icons/vsc";

// const Ylg_Institu = () => {
//   const images = [
//     "https://ylgindia.com/wp-content/uploads/2020/05/Tech_Feat_01.jpg",
//     "https://ylgindia.com/wp-content/uploads/2023/03/Facial_in_blog_01.jpg",
//     "https://ylgindia.com/wp-content/uploads/2023/03/Bridal-MastHead.jpg",
//     "https://ylgindia.com/wp-content/uploads/2023/03/Hands-Chocolate.jpg",
//   ];

//   const testimonialVideos = [
//     "https://www.youtube.com/embed/2hZ2fBmgB1w",
//     "https://www.youtube.com/embed/w_WO3fOIWes",
//   ];

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     number: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(formData);
//     alert("Form submitted!");
//   };

//   return (
//     <div className="w-full bg-gray-50">
//       {/* Title */}
//       <div className="text-center py-12 px-4">
//         <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
//           YLG Institut
//         </h1>
//       </div>

//       {/* Full-width Image */}
//       <div className="w-full h-64 sm:h-96 md:h-[500px]">
//         <img
//           src="https://ylgindia.com/wp-content/uploads/2024/03/Institut-Brouchure-1.png"
//           alt="YLG Institut"
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Top Two-column Section */}
//       <div className="flex flex-col md:flex-row w-full px-4 md:px-16 py-12 gap-8">
//         {/* Left Text */}
//         <div className="md:w-1/2 flex flex-col justify-center gap-4">
//           <h2 className="text-2xl font-bold text-gray-800 mb-2">
//             Dive into fashion, beauty, and style at YLG Institut!
//           </h2>
//           <p className="text-gray-700 text-base md:text-lg">
//             Passionate about glamour? Welcome home! Join top names in fashion, beauty,
//             and wellness on an exciting journey. Powered by excellence and backed by
//             expertise, we’ll refine your skills and boost your confidence.
//           </p>
//           <p className="text-gray-700 text-base md:text-lg">
//             Fill this form. We will connect with you!
//           </p>
//         </div>

//         {/* Right Enquiry Form */}
//         <div className="md:w-1/2 bg-white shadow-lg rounded-xl p-6 md:p-10 flex flex-col gap-4">
//           <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
//             Enquiry Form
//           </h2>
//           <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//             <div className="flex flex-col">
//               <label className="mb-1 font-semibold">Your Name</label>
//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 placeholder="Enter your name"
//                 className="border border-gray-300 rounded-lg p-2"
//                 required
//               />
//             </div>
//             <div className="flex flex-col">
//               <label className="mb-1 font-semibold">Your Email Id</label>
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="Enter your email"
//                 className="border border-gray-300 rounded-lg p-2"
//                 required
//               />
//             </div>
//             <div className="flex flex-col">
//               <label className="mb-1 font-semibold">Contact Number</label>
//               <input
//                 type="tel"
//                 name="number"
//                 value={formData.number}
//                 onChange={handleChange}
//                 placeholder="Enter your number"
//                 className="border border-gray-300 rounded-lg p-2"
//                 required
//               />
//             </div>
//             <button
//               type="submit"
//               className="bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition mt-2"
//             >
//               Submit
//             </button>
//           </form>
//         </div>
//       </div>

//       {/* About YLG Institut */}
//       <div className="px-4 md:px-16 py-12 max-w-6xl mx-auto">
//         <h2 className="text-2xl font-bold text-gray-800 mb-4">About YLG Institut</h2>
//         <p className="text-gray-700 text-base md:text-lg">
//           YLG Institut is India’s finest, professionally managed beauty training institut
//           established in 2008 at Bangalore with a promise to consistently deliver world
//           class education to all students at reasonable prices. YLG Institut caters to the
//           needs of the countries rapidly growing demand for professional Hair Care, Make-up
//           & Beauty Therapy, with a range of courses for young men and women. A landmark in
//           beauty training and education, YLG Institut’s trainers are qualified and the
//           facilities are world class. Our students are trained to the highest standards
//           of professionalism in hair and skin, as well as in relevant business and personal
//           grooming.
//         </p>
//       </div>

//       {/* Courses Section - CIDESCO & CIBTAC Logos */}
//       <div className="bg-[#f6ebe7] px-4 md:px-16 py-12 flex flex-col md:flex-row gap-8 justify-center items-center">
//         <div className="md:w-1/2 flex justify-center gap-4">
//           <img
//             src="https://ylgindia.com/wp-content/uploads/2024/02/cib1.png"
//             alt="CIDESCO"
//             className="w-32 h-auto object-contain"
//           />
//           <img
//             src="https://ylgindia.com/wp-content/uploads/2024/02/CIBTAC-1.png"
//             alt="CIBTAC"
//             className="w-32 h-auto object-contain"
//           />
//         </div>
//         <div className="md:w-1/2 flex justify-center md:justify-start gap-4 text-center md:text-left">
//           <p className="text-gray-700 text-base md:text-lg font-semibold">
//             The only Institut in South India to offer CIDESCO & CIBTAC
//           </p>
//         </div>
//       </div>

//       {/* Courses Details Sections */}
//       {/* CIBTAC */}
//       <div className="flex flex-col md:flex-row px-4 md:px-16 py-12 gap-8 items-center">
//         <div className="md:w-1/2">
//           <img
//             src="https://ylgindia.com/wp-content/uploads/2024/05/pexels-arina-krasnikova-6663368-1536x1025.jpg"
//             alt="CIBTAC Course"
//             className="w-full h-auto object-cover rounded-lg shadow-lg"
//           />
//         </div>
//         <div className="md:w-1/2 flex flex-col justify-center gap-4">
//           <h3 className="text-xl font-bold text-gray-800">CIBTAC</h3>
//           <p className="text-gray-700 text-base md:text-lg">Duration: 6 Months</p>
//           <p className="text-gray-700 text-base md:text-lg">
//             YLG Institut of Beauty Therapy, Hair dressing & Make-up is an accredited center
//             for the highly respected international certification for beauty therapy – CIBTAC,
//             a leader in the industry with over 30 years of experience in the education of
//             Beauty and Holistic therapists. Graduates certified by CIBTAC from these centers
//             are in high demand among leading global employers. They are valued for their
//             exceptional education standards and immediate readiness for salon work, equipped
//             with the necessary skills and experience to fulfill industry requirements.
//           </p>
//           <button className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-semibold py-2 px-6 rounded-lg w-40 mt-2 hover:opacity-90 transition">
//             Know More
//           </button>
//         </div>
//       </div>

//       {/* CIDESCO */}
//       <div className="flex flex-col md:flex-row-reverse px-4 md:px-16 py-12 gap-8 items-center">
//         <div className="md:w-1/2">
//           <img
//             src="https://ylgindia.com/wp-content/uploads/2024/05/pexels-sarb-emanuel-2635471-4207234-1536x1024.jpg"
//             alt="CIDESCO Course"
//             className="w-full h-auto object-cover rounded-lg shadow-lg"
//           />
//         </div>
//         <div className="md:w-1/2 flex flex-col justify-center gap-4">
//           <h3 className="text-xl font-bold text-gray-800">CIDESCO</h3>
//           <p className="text-gray-700 text-base md:text-lg">Duration: 6 Months</p>
//           <p className="text-gray-700 text-base md:text-lg">
//             The CIDESCO Diploma is the world’s prestigious qualification for Aesthetics and Beauty Therapy – Founded in 1946 in Brussels with our Head Office in Zurich, Switzerland, Comité International d’Esthétique et de Cosmétologie – CIDESCO is the World Standard for Beauty and Spa Therapy. A student obtaining a CIDESCO qualification is assured that the qualification will be recognised and respected worldwide within the Beauty and Spa Industry.
//           </p>
//           <button className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-semibold py-2 px-6 rounded-lg w-40 mt-2 hover:opacity-90 transition">
//             Know More
//           </button>
//         </div>
//       </div>

//       {/* ARTH */}
//       <div className="flex flex-col md:flex-row px-4 md:px-16 py-12 gap-8 items-center">
//         <div className="md:w-1/2">
//           <img
//             src="https://ylgindia.com/wp-content/uploads/2024/05/hair-5473078_1920-1024x708.jpg"
//             alt="ARTH Course"
//             className="w-full h-auto object-cover rounded-lg shadow-lg"
//           />
//         </div>
//         <div className="md:w-1/2 flex flex-col justify-center gap-4">
//           <h3 className="text-xl font-bold text-gray-800">ARTH</h3>
//           <p className="text-gray-700 text-base md:text-lg">Duration: 6-8 Months</p>
//           <p className="text-gray-700 text-base md:text-lg">
//             Enrolling in the ARTH course covering Trichology and Hair Science, advanced Hair and Scalp Consultation, Analysis, and Treatment offers numerous benefits. It provides in-depth knowledge of hair and scalp health, enabling accurate diagnosis and effective treatment recommendations. Learning advanced techniques in Hair Styling, Colouring, Haircuts, Hair Spa, and more not only opens doors to lucrative career opportunities but also allows for creative expression and client satisfaction. Staying updated with the latest trends ensures professionals remain competitive in the dynamic beauty industry, making continuous learning invaluable for career success.
//           </p>
//         </div>
//       </div>

//       {/* 4 Images Grid */}
//       <div className="max-w-6xl mx-auto px-4 md:px-16 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           {images.map((img, idx) => (
//             <div key={idx} className="w-full h-64 md:h-96 overflow-hidden rounded-lg shadow-lg">
//               <img
//                 src={img}
//                 alt={`image-${idx}`}
//                 className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
//               />
//             </div>
//           ))}
//         </div>

//         <div className="flex justify-center py-6">
//           <button className="py-2 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-semibold px-2 rounded-lg w-40 text-center mt-2 hover:opacity-90 transition">
//             Know More
//           </button>
//         </div>
//       </div>

//       {/* 6 Images Grid - 2 rows x 3 images */}
//       <div className="max-w-6xl mx-auto px-4 md:px-16 py-12 border-t border-gray-300">
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//           {[
//             "https://ylgindia.com/wp-content/uploads/2023/03/Facial_Feat_01.jpg",
//             "https://ylgindia.com/wp-content/uploads/2023/03/HairWash_in_blog_01.jpg",
//             "https://ylgindia.com/wp-content/uploads/2024/05/make-up-artist-2361921_1920.jpg",
//             "https://ylgindia.com/wp-content/uploads/2024/05/pexels-maria-geller-801267-2799605-scaled.jpg",
//             "https://ylgindia.com/wp-content/uploads/2024/05/pexels-cottonbro-3993311-scaled.jpg",
//             "https://ylgindia.com/wp-content/uploads/2024/05/pexels-polina-tankilevitch-3738338-scaled.jpg",
//           ].map((img, idx) => (
//             <div
//               key={idx}
//               className="w-full h-64 sm:h-64 md:h-72 overflow-hidden rounded-lg shadow-lg"
//             >
//               <img
//                 src={img}
//                 alt={`image-${idx}`}
//                 className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
//               />
//             </div>
//           ))}
//         </div>

//         <div className="flex justify-center mt-6">
//           <button className="py-2 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-semibold px-6 rounded-lg hover:opacity-90 transition">
//             Know More
//           </button>
//         </div>
//       </div>

//       {/* How We Make You Industry Ready */}
//    <div className="px-4 md:px-16 py-12 max-w-full mx-auto text-center">
//   <h2 className="text-3xl font-bold text-gray-800 mb-8">
//     How We Make You Industry Ready
//   </h2>
//   <div className="w-full overflow-hidden rounded-lg shadow-lg">
//     <img
//       src="https://ylgindia.com/wp-content/uploads/2024/05/a-2-768x432.png"
//       alt="Industry Ready"
//       className="w-full h-auto object-cover"
//     />
//   </div>
// </div>


//       {/* Testimonials */}
//       <div className="px-4 md:px-16 py-12 max-w-6xl mx-auto text-center">
//         <h2 className="text-3xl font-bold text-gray-800 mb-8">Testimonials</h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//           {testimonialVideos.map((video, idx) => (
//             <div key={idx} className="w-full aspect-video rounded-lg overflow-hidden shadow-lg">
//               <iframe
//                 src={video}
//                 title={`testimonial-${idx}`}
//                 className="w-full h-full"
//                 frameBorder="0"
//                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                 allowFullScreen
//               ></iframe>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Ylg_Institu;



import React, { useState } from "react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";


const Ylg_Institu = () => {
  
  const images = [
    "https://ylgindia.com/wp-content/uploads/2020/05/Tech_Feat_01.jpg",
    "https://ylgindia.com/wp-content/uploads/2023/03/Facial_in_blog_01.jpg",
    "https://ylgindia.com/wp-content/uploads/2023/03/Bridal-MastHead.jpg",
    "https://ylgindia.com/wp-content/uploads/2023/03/Hands-Chocolate.jpg",
  ];

  const testimonialVideos = [
    "https://www.youtube.com/embed/2hZ2fBmgB1w",
    "https://www.youtube.com/embed/w_WO3fOIWes",
  ];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form submitted!");
  };

  return (
    <>
    <div className="w-full bg-gray-50">
      {/* Title */}
      <div className="text-center py-12 px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          YLG Institut
        </h1>
      </div>

      {/* Full-width Image */}
      <div className="w-full h-64 sm:h-96 md:h-[500px]">
        <img
          src="https://ylgindia.com/wp-content/uploads/2024/03/Institut-Brouchure-1.png"
          alt="YLG Institut"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Top Two-column Section */}
      <div className="flex flex-col md:flex-row w-full px-4 md:px-16 py-12 gap-8">
        {/* Left Text */}
        <div className="md:w-1/2 flex flex-col justify-center gap-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            Dive into fashion, beauty, and style at YLG Institut!
          </h2>
          <p className="text-gray-700 text-base md:text-lg">
            Passionate about glamour? Welcome home! Join top names in fashion, beauty,
            and wellness on an exciting journey. Powered by excellence and backed by
            expertise, we’ll refine your skills and boost your confidence.
          </p>
          <p className="text-gray-700 text-base md:text-lg">
            Fill this form. We will connect with you!
          </p>
        </div>

        {/* Right Enquiry Form */}
        <div className="md:w-1/2 bg-white shadow-lg rounded-xl p-6 md:p-10 flex flex-col gap-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 text-center">
            Enquiry Form
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="border border-gray-300 rounded-lg p-2 md:p-3 w-full"
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="border border-gray-300 rounded-lg p-2 md:p-3 w-full"
              required
            />
            <input
              type="tel"
              name="number"
              value={formData.number}
              onChange={handleChange}
              placeholder="Contact Number"
              className="border border-gray-300 rounded-lg p-2 md:p-3 w-full"
              required
            />
            <button className="bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition mt-2">
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* About YLG Institut */}
      <div className="px-4 md:px-16 py-12 max-w-6xl mx-auto text-center md:text-left">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">About YLG Institut</h2>
        <p className="text-gray-700 text-base md:text-lg">
          YLG Institut is India’s finest, professionally managed beauty training institut
          established in 2008 at Bangalore with a promise to consistently deliver world
          class education to all students at reasonable prices. YLG Institut caters to the
          needs of the countries rapidly growing demand for professional Hair Care, Make-up
          & Beauty Therapy, with a range of courses for young men and women.
        </p>
      </div>

      {/* Courses Section - CIDESCO & CIBTAC Logos */}
      <div className="bg-[#f6ebe7] px-4 md:px-16 py-12 flex flex-col md:flex-row gap-8 justify-center items-center">
        <div className="flex justify-center md:justify-start gap-4 w-full md:w-1/2">
          <img
            src="https://ylgindia.com/wp-content/uploads/2024/02/cib1.png"
            alt="CIDESCO"
            className="w-24 md:w-32 h-auto object-contain"
          />
          <img
            src="https://ylgindia.com/wp-content/uploads/2024/02/CIBTAC-1.png"
            alt="CIBTAC"
            className="w-24 md:w-32 h-auto object-contain"
          />
        </div>
        <div className="md:w-1/2 flex justify-center md:justify-start gap-4 text-center md:text-left">
          <p className="text-gray-700 text-base md:text-lg font-semibold">
            The only Institut in South India to offer CIDESCO & CIBTAC
          </p>
        </div>
      </div>

      {/* Courses Details Sections */}
      {/** CIBTAC, CIDESCO, ARTH Sections */}
      {["CIBTAC", "CIDESCO", "ARTH"].map((course, idx) => {
        const courseData = {
          CIBTAC: {
            img: "https://ylgindia.com/wp-content/uploads/2024/05/pexels-arina-krasnikova-6663368-1536x1025.jpg",
            duration: "6 Months",
            desc: "YLG Institut of Beauty Therapy, Hair dressing & Make-up is an accredited center for the highly respected international certification for beauty therapy – CIBTAC.",
          },
          CIDESCO: {
            img: "https://ylgindia.com/wp-content/uploads/2024/05/pexels-sarb-emanuel-2635471-4207234-1536x1024.jpg",
            duration: "6 Months",
            desc: "The CIDESCO Diploma is the world’s prestigious qualification for Aesthetics and Beauty Therapy – recognized and respected worldwide.",
          },
          ARTH: {
            img: "https://ylgindia.com/wp-content/uploads/2024/05/hair-5473078_1920-1024x708.jpg",
            duration: "6-8 Months",
            desc: "Enrolling in the ARTH course covering Trichology and Hair Science, advanced Hair and Scalp Consultation, Analysis, and Treatment offers numerous benefits.",
          },
        };

        return (
          <div
            key={idx}
            className={`flex flex-col md:flex-row ${
              idx % 2 !== 0 ? "md:flex-row-reverse" : ""
            } px-4 md:px-16 py-12 gap-8 items-center`}
          >
            <div className="md:w-1/2">
              <img
                src={courseData[course].img}
                alt={`${course} Course`}
                className="w-full h-auto object-cover rounded-lg shadow-lg"
              />
            </div>
            <div className="md:w-1/2 flex flex-col justify-center gap-4">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800">{course}</h3>
              <p className="text-gray-700 text-base md:text-lg">Duration: {courseData[course].duration}</p>
              <p className="text-gray-700 text-base md:text-lg">{courseData[course].desc}</p>
              <button className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-semibold py-2 px-6 rounded-lg w-40 mt-2 hover:opacity-90 transition">
                Know More
              </button>
            </div>
          </div>
        );
      })}

      {/* 4 Images Grid */}
      <div className="max-w-6xl mx-auto px-4 md:px-16 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {images.map((img, idx) => (
            <div key={idx} className="w-full h-64 md:h-96 overflow-hidden rounded-lg shadow-lg">
              <img
                src={img}
                alt={`image-${idx}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>

      {/* How We Make You Industry Ready */}
      <div className="px-4 md:px-16 py-12 max-w-full mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
          How We Make You Industry Ready
        </h2>
        <div className="w-full overflow-hidden rounded-lg shadow-lg">
          <img
            src="https://ylgindia.com/wp-content/uploads/2024/05/a-2-768x432.png"
            alt="Industry Ready"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>

      {/* Testimonials */}
      <div className="px-4 md:px-16 py-12 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">Testimonials</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {testimonialVideos.map((video, idx) => (
            <div key={idx} className="w-full aspect-video rounded-lg overflow-hidden shadow-lg">
              <iframe
                src={video}
                title={`testimonial-${idx}`}
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </div>
     <footer className="bg-gray-900 text-white py-12 px-6 sm:px-10 md:px-16 lg:px-24">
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
        </>
  );
};

export default Ylg_Institu;
