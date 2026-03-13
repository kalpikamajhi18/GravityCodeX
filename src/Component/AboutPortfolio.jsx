import React, { useState } from 'react'
import PortfolioCards from './PortfolioCards'
import ShinyText from '../Animation/ShinyText'

const AboutPortfolio = () => {

  const [portfolioData] = useState([
    {
      image: "https://framerusercontent.com/images/kSNWwZnlXmObrxxkf8A0ATWAqUM.png",
      name: "Sameer Yadav",
      role: "Developer",
      description: "Creative Developer building fast, scalable, and user-focused web applications.",
      link: "hooo",
    },
       {
      image: "https://framerusercontent.com/images/kSNWwZnlXmObrxxkf8A0ATWAqUM.png",
      name: "Anand Raj Tiwari",
      role: "Non-Coder Developer",
      description: "Turning ideas into functional products using smart no-code tools and automation.",
      link: "https://artsy-attributes-102244.framer.app/",
    },
     {
      image: "https://framerusercontent.com/images/kSNWwZnlXmObrxxkf8A0ATWAqUM.png",
      name: "Saumya Mangalani",
      role: "Designer",
      description: "UI/UX Designer crafting intuitive and visually engaging digital experiences.",
      link: "hooo",
    },
     {
      image: "https://framerusercontent.com/images/kSNWwZnlXmObrxxkf8A0ATWAqUM.png",
      name: "Aryan Sonwani",
      role: "Non-Coder Developer",
      description: "No-Code Developer building powerful digital solutions without traditional coding.",
      link: "hooo",
    },
  
     {
      image: "public/gagan_portfolio.png",
      name: "Gagan Kuswaha",
      role: "Video Editor",
      description: "Creative Video Editor crafting engaging visuals, smooth transitions, and impactful stories that leave a lasting impression.",
      link: "hooo",
    },
     {
      image: "public/tarun_portfolio.png",
      name: "Tarun  Chandel",
      role: "Designer",
      description: "Designing beautiful interfaces that blend creativity with functionality.",
      link: "hooo",
    },
    
    // baaki objects
  ])

  return (
    <div className='h-[200%] bg-black p-10 w-full flex flex-col justify-center items-center'>
        <div className="flex items-center gap-2 px-5 lg:text-xl py-2 justify-center w-fit rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-5">

          <ShinyText
            text="★ About Our Team"
            speed={2}
            delay={0}
            color="#b5b0b0"
            shineColor="#ffffff"
            spread={120}
            direction="left"
            yoyo={false}
            pauseOnHover={false}
            disabled={false}
          />
        </div>
      <div className='w-full h-full border border-white/70 rounded-4xl flex flex-wrap gap-10 justify-around p-7'>
        
        {portfolioData.map((item, index) => (
          <PortfolioCards key={index} {...item} />
        ))}

      </div>
    </div>
  )
}

export default AboutPortfolio