
// import './App.css'
// import Home from './Pages/Home/Home'
// import InfoCards from './Pages/InfoCards/InfoCards'
// import Service_Menu from './Pages/Service_Menu/Service_Menu'
// import Trending_Offers from './Pages/Trending_Offers/Trending_Offers'
// import WaxingSection from './Pages/WaxingSection/WaxingSection'
// import Navbar from './Shared/Navbar/Navbar'

// function App() {
 

//   return (
//     <>
//     <Navbar/>
//      <Home/>
//      <InfoCards/>
//      <Service_Menu/>
//      <Trending_Offers/>
//      <WaxingSection/>
//     </>
//   )
// }

// export default App




import React, { useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import Homes from './Page/Homes/Index'
import './App.css'
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
// import Home from './Page/Home/Index.jsx'
import Navbar from './Shared/Navbar/Navbar'
import Home_Page from "./Components/Detail_Pages/Home_Pages/Home_Page";
import Card_detail_Page from "./Components/Detail_Pages/Card_detail_Page/Card_detail_Page";
import Service_Menu_Page from "./Components/Detail_Pages/ Service_Menu_Page/ Service_Menu_Page";
import NotFound from "./Components/Detail_Pages/NotFound/NotFound";
import Book_an_Appointment from "./Components/Detail_Pages/Book-an-Appointment/Book_an_Appointment";
import Careers from "./Components/Detail_Pages/Careers/Careers";
import Ylg_Institu from "./Components/Detail_Pages/Ylg-Institu/Ylg_Institu";
import Franchise from "./Components/Detail_Pages/Franchise/Franchise";
import Contact from "./Components/Detail_Pages/Contact/Contact";
import Shop from "./Components/Detail_Pages/Shop/Shop";
import Blogs from "./Components/Detail_Pages/Blogs/Blogs";

// function App() {
 

//   return (
//     <>
    // <Navbar/>
    //  <Home/>
    //  <InfoCards/>
    //  <Service_Menu/>
    //  <Trending_Offers/>
    //  <WaxingSection/>
//     </>
//   )
// }

// export default App




function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />

      <Navbar />

      <Routes>
        <Route path="/" element={<Homes/>} />
        <Route path="/home_page" element={<Home_Page/>} />
        <Route path="/card_detail_page" element={<Card_detail_Page />} />
        <Route path="/service_menu_page" element={<Service_Menu_Page />} />
         <Route path="/notfound" element={<NotFound />} />
        <Route path="/book_an_appointment" element={<Book_an_Appointment />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/ylg_institu" element={<Ylg_Institu />} />
        <Route path="/franchise" element={<Franchise />} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/shop" element={<Shop/>} />
        <Route path="/blogs" element={<Blogs/>} />












      </Routes>

      {/* WhatsApp  Button */}
      <a
        href="https://wa.me/917317018945"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 z-50 left-10 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition duration-300"
      >
        <FaWhatsapp size={30} />
      </a>
    </>
  );
}

export default App;