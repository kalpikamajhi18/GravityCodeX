import React from 'react'
import AboutHeroSection from '../Component/AboutHeroSection'
import AboutPortfolio from '../Component/AboutPortfolio'
import WhyChoseUs from '../Component/WhyChoseUs'

const About = () => {
  return (
    <div className=' bg-amber-200 pt-18  '>
      <AboutHeroSection/>
      <AboutPortfolio/>
      <WhyChoseUs/>
     
    </div>
  )
}

export default About
