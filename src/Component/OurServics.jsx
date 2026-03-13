import React, { useState } from 'react'
import Cards from './Cards'
import StarBorder from '../Animation/StarBorder'
import ShinyText from '../Animation/ShinyText'
import BlurText from '../Animation/BlurText'
import Antigravity from '../Animation/Antigravity'


const OurServics = () => {
  const [content] = useState([
    {
      img: "https://framerusercontent.com/images/kSNWwZnlXmObrxxkf8A0ATWAqUM.png",
      Number: "/01",
      service: "Brand Identity",
      para: "Create visual identities that align with your voice and make lasting impressions."
    },
    {
      img: "https://framerusercontent.com/images/9I7Qx7g7CBfFZ73OXVEkVFSQ.png",
      Number: "/02",
      service: "UI/UX Design",
      para: "Focus on user-first interfaces that are both beautiful, intuitive, and purposeful."
    },
    {
      img: "https://framerusercontent.com/images/8k6Berw12UVQksnDsQX0hgMEs.png",
      Number: "/03",
      service: "Web Development",
      para: "Develop high-performance websites and apps built to grow with you."
    },
    {
      img: "https://framerusercontent.com/images/zPbOW46xOX0IqHUqx1WsHTkDEeo.png",
      Number: "/04",
      service: "Digital Marketing",
      para: "Craft data-driven campaigns that attract, engage, and convert across channels."
    }
  ])

  return (
    <section className="w-full min-h-screen bg-black px-5 py-10 lg:px-10 lg:py-16 flex flex-col gap-10">

      {/* Button */}
      <div
 className=" w-fit px-6 py-2 border-white/10 border  bg-white/5 backdrop-blur-md   lg:px-8 lg:py-3 text-white rounded-3xl"
 
      ><ShinyText
text="Our Services"
  speed={2}
  delay={0}
  color="#b5b5b5"
  shineColor="#ffffff"
  spread={120}
  direction="left"
  yoyo={false}
  pauseOnHover={false}
  disabled={false}
      />
          
      </div>

      {/* heading} */}
      <div className="w-full flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <h1 className="bg-linear-to-r from-white  to-white/30 
               bg-clip-text text-transparent text-4xl lg:text-6xl">
          What We Do
        </h1>

          
            <BlurText
                text="We craft digital experiences from idea to launch - blending strategy,  design, and engineering to build products that perform."
                delay={100}
                animateBy="words"
                direction="top"
                className="text-white lg:flex lg:justify-end opacity-80 text-[15px] tracking-[0.4px] lg:text-[16px]  lg:w-1/2 lg:text-right lg:ml-15"
              />
      </div>

      {/* Cards */}
      <div className="w-full flex relative flex-col border border-[#ffffff80] rounded-2xl overflow-hidden lg:flex-row">

        {content.map((item, index) => (
          <Cards key={index} content={item} />
        ))}
      </div>

    </section>
  )
}

export default OurServics
