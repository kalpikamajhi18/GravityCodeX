import React from 'react'
import { Outlet } from 'react-router-dom'
import HomePage from './Pages/HomePage'
import Navbar from './Component/Navbar'
import FooterLinks from './Component/FooterLinks'
import ContactUs from './Component/ContactUs'
import Faqs from './Component/Faqs'

const MainOutlet = () => {
  return (
    <div>
      <Navbar />

      <Outlet  />
      <Faqs/>
      <ContactUs/>
      <FooterLinks   />
    </div>
  )
}

export default MainOutlet
