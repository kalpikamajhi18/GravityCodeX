import React from 'react'
import Navbar from '../Component/Navbar'
import Herosection from '../Component/Herosection'
import OurServics from '../Component/OurServics'
import AboutUs from '../Component/AboutUs'
import OurProcess from '../Component/OurProcess'
import ContactUs from '../Component/ContactUs'
import FooterLinks from '../Component/FooterLinks'

const HomePage = () => {
  return (
    <>
      <Navbar  />
      <Herosection/>
      <OurServics/>
      <AboutUs/>
      <OurProcess/>
    </>
  )
}

export default HomePage
