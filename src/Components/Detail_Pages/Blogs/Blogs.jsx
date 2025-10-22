import React from "react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";


const blogData = [
  {
    img: "https://ylgindia.com/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-28-at-11.04.44-AM.jpeg",
    date: "January 28, 2025",
    title: "The Ultimate Skin Care Routine for Healthy, Radiant Skin",
  },
  {
    img: "https://ylgindia.com/wp-content/uploads/2020/06/HairSerum_Feat.jpg",
    date: "March 11, 2022",
    title: "Which Serum is Best for Hair?",
  },
  {
    img: "https://ylgindia.com/wp-content/uploads/2020/06/YLGHome_Feat.jpg",
    date: "June 20, 2020",
    title: "What are the benefits of home salon?",
  },
  {
    img: "https://ylgindia.com/wp-content/uploads/2020/06/HairWash_Feat.jpg",
    date: "June 20, 2020",
    title: "Best professional shampoo and conditioner.",
  },
  {
    img: "https://ylgindia.com/wp-content/uploads/2023/03/Facial_Feat_02.jpg",
    date: "June 20, 2020",
    title: "Benefits of facial.",
  },
  {
    img: "https://ylgindia.com/wp-content/uploads/2023/03/Society-Wax.jpg",
    date: "June 20, 2020",
    title: "A brief on waxing.",
  },
  {
    img: "https://ylgindia.com/wp-content/uploads/2020/06/Curls_Feat_01.jpg",
    date: "June 20, 2020",
    title: "Best Hair Cuts for Curly Hair – YLG",
  },
  {
    img: "https://ylgindia.com/wp-content/uploads/2020/06/HairSPA_Feat_01.jpg",
    date: "June 20, 2020",
    title: "Hair SPA in Bangalore",
  },
  {
    img: "https://ylgindia.com/wp-content/uploads/2023/03/What-the-Fudge.jpg",
    date: "June 20, 2020",
    title: "Keratin hair treatment.",
  },
  {
    img: "https://ylgindia.com/wp-content/uploads/2023/03/Ombre-Bombshell.jpg",
    date: "June 6, 2020",
    title: "Best haircuts for women",
  },
];
const Blogs = () => {
  return (
    <>
    <div className="bg-white py-12 px-6 md:px-16">
      <div className="flex flex-col md:flex-row items-center justify-center gap-10">
        {/* Left Section - Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://ylgindia.com/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-28-at-11.04.44-AM.jpeg"
            alt="Blog"
            className="rounded-2xl w-full lg:w-[90%] md:w-[80%] object-cover shadow-md"
          />
        </div>

        {/* Right Section - Text */}
        <div className="w-full md:w-1/2 flex flex-col gap-4 text-center md:text-left">
          <p className="text-gray-500 text-sm">Blogs • January 28, 2025</p>
          <h2 className="text-2xl lg:text-3xl  md:text-xl  font-semibold text-[#2c2c2c]">
            The Ultimate Skin Care Routine for Healthy, Radiant Skin
          </h2>
          <p className="text-gray-700  md:text-xs  lg:text-xl leading-relaxed">
            A well-curated skin care routine is essential to achieve healthy, glowing skin.
            From cleansing to sun protection, each step plays a vital role in maintaining
            your skin’s health. Whether you’re exploring best skin care products or ...
          </p>

          <button className="mt-4 px-6 py-2 bg-[#9c2d2b] text-white rounded-full hover:bg-[#b33b39] transition-all duration-300 w-fit mx-auto md:mx-0">
            Read Article
          </button>
        </div>
      </div>


      {/* 2nd */}
       <div className="flex flex-col md:flex-row items-center justify-center gap-10 py-5">
        {/* Left Section - Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://ylgindia.com/wp-content/uploads/2020/06/HairSerum_Feat.jpg"
            alt="Blog"
            className="rounded-2xl w-full lg:w-[90%] md:w-[80%] object-cover shadow-md"
          />
        </div>

        {/* Right Section - Text */}
        <div className="w-full md:w-1/2 flex flex-col gap-4 text-center md:text-left">
          <p className="text-gray-500 text-sm">Blogs • March 11, 2022</p>
          <h2 className="text-2xl lg:text-3xl  md:text-xl  font-semibold text-[#2c2c2c]">
            Which Serum is Best for Hair?
          </h2>
          <p className="text-gray-700  md:text-xs  lg:text-xl leading-relaxed">
         The majority of people use shampoo and conditioners as a part of their hair
          care routine. But, only a few use Hair Serum. We must understand that it is
           also vital to maintain healthy hair.   Hair serum is packed ..
          </p>

          <button className="mt-4 px-6 py-2 bg-[#9c2d2b] text-white rounded-full hover:bg-[#b33b39] transition-all duration-300 w-fit mx-auto md:mx-0">
            Read Article
          </button>
        </div>
      </div>
      {/* 3rd */}
       <div className="flex flex-col md:flex-row items-center justify-center gap-10 py-5">
        {/* Left Section - Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://ylgindia.com/wp-content/uploads/2020/06/YLGHome_Feat.jpg"
            alt="Blog"
            className="rounded-2xl w-full lg:w-[90%] md:w-[80%] object-cover shadow-md"
          />
        </div>

        {/* Right Section - Text */}
        <div className="w-full md:w-1/2 flex flex-col gap-4 text-center md:text-left">
          <p className="text-gray-500 text-sm">Health  • June 20, 2020</p>
          <h2 className="text-2xl lg:text-3xl  md:text-xl  font-semibold text-[#2c2c2c]">
            What are the benefits of home salon?
          </h2>
          <p className="text-gray-700  md:text-xs  lg:text-xl leading-relaxed">
        What are the benefits of home salon?  Time saving   Sometimes we may have 
        a hectic schedule throughout the day. And making time for a salon visit might
         become impossible. Therefore, you should book an appointment with a ...
          </p>

          <button className="mt-4 px-6 py-2 bg-[#9c2d2b] text-white rounded-full hover:bg-[#b33b39] transition-all duration-300 w-fit mx-auto md:mx-0">
            Read Article
          </button>
        </div>
      </div>

      {/* 4th */}

      <div className="flex flex-col md:flex-row items-center justify-center gap-10 py-5">
        {/* Left Section - Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://ylgindia.com/wp-content/uploads/2020/06/HairWash_Feat.jpg"
            alt="Blog"
            className="rounded-2xl w-full lg:w-[90%] md:w-[80%] object-cover shadow-md"
          />
        </div>

        {/* Right Section - Text */}
        <div className="w-full md:w-1/2 flex flex-col gap-4 text-center md:text-left">
          <p className="text-gray-500 text-sm">HAIR  • June 20, 2020</p>
          <h2 className="text-2xl lg:text-3xl  md:text-xl  font-semibold text-[#2c2c2c]">
Best professional shampoo and conditioner.
          </h2>
          <p className="text-gray-700  md:text-xs  lg:text-xl leading-relaxed">
      Hair wash is vital for both men and women. But, how many of us use the right
       product according to the hair type. This question may leave you surprised.
        We must have good knowledge about what shampoo ...
          </p>

          <button className="mt-4 px-6 py-2 bg-[#9c2d2b] text-white rounded-full hover:bg-[#b33b39] transition-all duration-300 w-fit mx-auto md:mx-0">
            Read Article
          </button>
        </div>
      </div>
      {/* 5th */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 py-5">
        {/* Left Section - Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://ylgindia.com/wp-content/uploads/2023/03/Facial_Feat_02.jpg"
            alt="Blog"
            className="rounded-2xl w-full lg:w-[90%] md:w-[80%] object-cover shadow-md"
          />
        </div>

        {/* Right Section - Text */}
        <div className="w-full md:w-1/2 flex flex-col gap-4 text-center md:text-left">
          <p className="text-gray-500 text-sm">HAILTH  • June 20, 2020</p>
          <h2 className="text-2xl lg:text-3xl  md:text-xl  font-semibold text-[#2c2c2c]">
Benefits of facial.          </h2>
          <p className="text-gray-700  md:text-xs  lg:text-xl leading-relaxed">
    The demand for facial been skyrocketing among men and women in recent times.
     Nowadays, various skincare brands have launched their home facial kit. 
     Therefore, it has become easier for people to get radiant and younger-looking 
     skin without visiting the ...
          </p>

          <button className="mt-4 px-6 py-2 bg-[#9c2d2b] text-white rounded-full hover:bg-[#b33b39] transition-all duration-300 w-fit mx-auto md:mx-0">
            Read Article
          </button>
        </div>
      </div>
      {/* 6TH */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 py-5">
        {/* Left Section - Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://ylgindia.com/wp-content/uploads/2023/03/Society-Wax.jpg"
            alt="Blog"
            className="rounded-2xl w-full lg:w-[90%] md:w-[80%] object-cover shadow-md"
          />
        </div>

        {/* Right Section - Text */}
        <div className="w-full md:w-1/2 flex flex-col gap-4 text-center md:text-left">
          <p className="text-gray-500 text-sm"> Wellness • June 20, 2020</p>
          <h2 className="text-2xl lg:text-3xl  md:text-xl  font-semibold text-[#2c2c2c]">
                 A brief on waxing.        </h2>
          <p className="text-gray-700  md:text-xs  lg:text-xl leading-relaxed">
            Waxing is the process of hair removal from different parts of the body.
             It is one of the safest and the best methods as it has many health benefits.  
             Book an Appointment – YLG today and schedule your ...
          </p>

          <button className="mt-4 px-6 py-2 bg-[#9c2d2b] text-white rounded-full hover:bg-[#b33b39] transition-all duration-300 w-fit mx-auto md:mx-0">
            Read Article
          </button>
        </div>
      </div>

      {/* 7TH */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 py-5">
        {/* Left Section - Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://ylgindia.com/wp-content/uploads/2020/06/Curls_Feat_01.jpg"
            alt="Blog"
            className="rounded-2xl w-full lg:w-[90%] md:w-[80%] object-cover shadow-md"
          />
        </div>

        {/* Right Section - Text */}
        <div className="w-full md:w-1/2 flex flex-col gap-4 text-center md:text-left">
          <p className="text-gray-500 text-sm"> HAIR • June 20, 2020</p>
          <h2 className="text-2xl lg:text-3xl  md:text-xl  font-semibold text-[#2c2c2c]">
                 Best Hair Cuts for Curly Hair – YLG       </h2>
          <p className="text-gray-700  md:text-xs  lg:text-xl leading-relaxed">
          All curly hair ladies out there! We understand the struggle behind the
           perfect locks! In this blog, you will learn about a few haircut tips 
           that will make maintaining your curls so much easier.   YLG Salon is 
           one of the best ...
          </p>

          <button className="mt-4 px-6 py-2 bg-[#9c2d2b] text-white rounded-full hover:bg-[#b33b39] transition-all duration-300 w-fit mx-auto md:mx-0">
            Read Article
          </button>
        </div>
      </div>
      {/* 8th */}

       <div className="flex flex-col md:flex-row items-center justify-center gap-10 py-5">
        {/* Left Section - Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://ylgindia.com/wp-content/uploads/2020/06/HairSPA_Feat_01.jpg"
            alt="Blog"
            className="rounded-2xl w-full lg:w-[90%] md:w-[80%] object-cover shadow-md"
          />
        </div>

        {/* Right Section - Text */}
        <div className="w-full md:w-1/2 flex flex-col gap-4 text-center md:text-left">
          <p className="text-gray-500 text-sm"> HAIR • June 20, 2020</p>
          <h2 className="text-2xl lg:text-3xl  md:text-xl  font-semibold text-[#2c2c2c]">
                 Hair SPA in Bangalore
      </h2>
          <p className="text-gray-700  md:text-xs  lg:text-xl leading-relaxed">
        Both men and women have started to focus on their looks in recent times.
         They are willing to spend money to look gorgeous. However, time and
          money both matter in their fashion life. YLG Salon is ...
          </p>

          <button className="mt-4 px-6 py-2 bg-[#9c2d2b] text-white rounded-full hover:bg-[#b33b39] transition-all duration-300 w-fit mx-auto md:mx-0">
            Read Article
          </button>
        </div>
      </div>

      {/* 9th */}
       <div className="flex flex-col md:flex-row items-center justify-center gap-10 py-5">
        {/* Left Section - Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://ylgindia.com/wp-content/uploads/2023/03/What-the-Fudge.jpg"
            alt="Blog"
            className="rounded-2xl w-full lg:w-[90%] md:w-[80%] object-cover shadow-md"
          />
        </div>

        {/* Right Section - Text */}
        <div className="w-full md:w-1/2 flex flex-col gap-4 text-center md:text-left">
          <p className="text-gray-500 text-sm"> HEALTH • June 20, 2020</p>
          <h2 className="text-2xl lg:text-3xl  md:text-xl  font-semibold text-[#2c2c2c]">
                
Keratin hair treatment.
      </h2>
          <p className="text-gray-700  md:text-xs  lg:text-xl leading-relaxed">
      Nowadays, keratin hair treatment is trending. But, you can try it only if 
      you have proper knowledge about it. Women with curly or frizzy hair 
      problems prefer this treatment the most. Generally, a keratin 
      treatment is nothing but a hair ...

          </p>

          <button className="mt-4 px-6 py-2 bg-[#9c2d2b] text-white rounded-full hover:bg-[#b33b39] transition-all duration-300 w-fit mx-auto md:mx-0">
            Read Article
          </button>
        </div>
      </div>
      {/* 10th */}

      <div className="flex flex-col md:flex-row items-center justify-center gap-10 py-5">
        {/* Left Section - Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://ylgindia.com/wp-content/uploads/2023/03/Ombre-Bombshell.jpg"
            alt="Blog"
            className="rounded-2xl w-full lg:w-[90%] md:w-[80%] object-cover shadow-md"
          />
        </div>

        {/* Right Section - Text */}
        <div className="w-full md:w-1/2 flex flex-col gap-4 text-center md:text-left">
          <p className="text-gray-500 text-sm">  Hair •  June 6, 2020</p>
          <h2 className="text-2xl lg:text-3xl  md:text-xl  font-semibold text-[#2c2c2c]">
                
Best haircuts for women
      </h2>
          <p className="text-gray-700  md:text-xs  lg:text-xl leading-relaxed">
     A good haircut not only enhances your look but also improves the overall 
     aesthetics of the body. Furthermore, it can boost your self-confidence
      to the next level for weeks to come.  In this blog, we will ...

          </p>

          <button className="mt-4 px-6 py-2 bg-[#9c2d2b] text-white rounded-full hover:bg-[#b33b39] transition-all duration-300 w-fit mx-auto md:mx-0">
            Read Article
          </button>
        </div>
      </div>



      <div className="bg-white py-12 px-6 md:px-10">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-[#2c2c2c]">
        Latest <span className="text-[#9c2d2b]">Blogs</span>
      </h2>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {blogData.map((blog, index) => (
          <div
            key={index}
            className="bg-[#fff] shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition duration-300 flex flex-col"
          >
            <img
              src={blog.img}
              alt={blog.title}
              className="h-56 w-full object-cover"
            />
            <div className="p-5 flex flex-col flex-grow">
              <p className="text-gray-500 text-sm mb-2">📅 {blog.date}</p>
              <h3 className="text-lg font-semibold text-[#2c2c2c] mb-3 leading-snug">
                {blog.title}
              </h3>

              <button className="mt-auto px-4 py-2 bg-[#9c2d2b] text-white rounded-full hover:bg-[#b33b39] transition-all duration-300 w-fit">
                Read Article
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>

     {/* fooder  */}
         <footer className="bg-[#f6ebe7] text-black py-12 px-6 sm:px-10 md:px-16 lg:px-24">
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
      <a href="#" className="hover:text-[#ff8fab] transition">
        <FaFacebookF size={24} />
      </a>
      <a href="#" className="hover:text-[#ff8fab] transition">
        <FaInstagram size={24} />
      </a>
      <a href="#" className="hover:text-[#ff8fab] transition">
        <FaYoutube size={24} />
      </a>
    </div>
    
                </div>
        
              </div>
            </footer>
    </>
  );
};

export default Blogs;
