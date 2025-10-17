import React from 'react'
import Navbar from '../../Shared/Navbar/Navbar'
import Home from '../../Pages/Home/Home'
import InfoCards from '../../Pages/InfoCards /InfoCards '
import ShopEssentials from '../../Pages/ ShopEssentials /ShopEssentials '
import Service_Menu from '../../Pages/Service_Menu/Service_Menu'
import Trending_Offers from '../../Pages/Trending_Offers/Trending_Offers'
import WaxingSection from '../../Pages/WaxingSection/WaxingSection'
import Testimonials from '../../Pages/Testimonials/Testimonials'
import Blog from '../../Pages/ Blog/ Blog'
import Faq from '../../Pages/FAQ /Faq'
import Footer from '../../Shared/Fooder/Fooder'
// import WaxingSection from '../../Pages/WaxingSection/WaxingSection'

const Index = () => {
  return (
  <>
     {/* <Navbar/> */}
     {/* <Home/> */}
     <InfoCards/>
     <Service_Menu/>
     <Trending_Offers/>
     <WaxingSection/>
     <ShopEssentials/>
     <Testimonials/>
     <Blog/>
     <Faq/>
     <Footer/>
  </>
  )
}

export default Index