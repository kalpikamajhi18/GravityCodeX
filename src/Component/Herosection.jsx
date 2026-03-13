import React from "react";
import { motion } from "framer-motion";
import BlurText from "../Animation/BlurText";
import SplitText from "../Animation/SplitText";
import FadeContent from "../Animation/FadeContent";

const HeroSection = () => {

  const handleAnimationComplete = () => {
    console.log('Animation completed!');
  };
  return (
      <FadeContent blur={true} duration={1000} easing="ease-in-out" initialOpacity={0}>

    <section className="relative w-full h-screen bg-black overflow-hidden text-white ">

        {/* gradient */}

        <div
          className="absolute inset-0 top-[55%] h-95
             bg-[radial-gradient(ellipse_at_center,rgba(132,255,0,0.18)_0%,rgba(0,0,0,0.9)_60%)]
             z-0 "
        />
        {/* Background blur */}
        <img
          src="/hero_section_bg_blur.png"
          alt="Background Blur"
          className="absolute inset-9 w-full h-[98%] object-bottom object-cover opacity-50 blur-[1px] "
        />




        {/* Glow behind ring */}
        <div
          className="absolute top-[18%] md:top-[15%] left-[80%] md:left-[70%] lg:left-[50%]
                   -translate-x-1/2
                   w-80 h-100
                   md:w-120

                   lg:w-80 lg:h-105
                   bg-[#223602]
                   blur-[140px]
                   rounded-full
                   z-0"
        />

        {/* Floating Ring */}
        
        <motion.img
          src="/hero_section_bg_removal_ring.avif"
          alt="3D Ring"
          className="absolute top-[18%] lg:top-[25%] left-[70%] lg:left-[52%]
                   -translate-x-1/2
                   w-50 lg:w-100
                   md:left-[70%]
                   md:w-75
                   z-10
                   blur-[1px]"
          animate={{
            y: [-10, -50, -10],

          }}
          transition={{

            y: {
              repeat: Infinity,
              ease: "easeInOut",
              duration: 6,
            },
          }}
        />

        {/* CONTENT */}
        <div className="relative z-20 pt-35 md:pt-10 lg:pt-0 h-full flex items-center">
          <div className="w-full px-6  lg:px-20">

            {/* Label */}
            <div

              className="flex lg:flex items-center justify-start sm:justify-start sm:-pl-10  text-xl md:text-3xl lg:justify-start lg:items-center gap-2 lg:text-sm text-gray-400 mb-6 lg:pl-16 "
            >
              <span className="w-2 h-2 bg-lime-400 rounded-3 " ></span>
              <BlurText
                text="CREATIVE AGENCY "
                delay={200}
                animateBy="words"
                direction="top"
                onAnimationComplete={handleAnimationComplete}
                className="text-xl mb-0 leading-5.5  "
              />
            </div>

            {/* Heading */}
            <h1
              className="font-light w-full "
            >
              <span className="flex flex-col items-start lg:items-start tracking-wider text-7xl md:text-8xl  lg:text-9xl ">
                <SplitText
                  text="Creative"
                  className="flex flex-col items-start lg:items-start tracking-wider text-7xl md:text-8xl  lg:text-9xl lg:pl-13"
                  delay={50}
                  duration={1.25}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 80 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                  rootMargin="-100px"
                  textAlign="center"
                  onLetterAnimationComplete={handleAnimationComplete}
                  showCallback
                />
              </span>

              <span className="flex flex-col text-7xl lg:flex lg:flex-row lg:gap-7 md:tracking-normal  lg:text-[130px] lg:pl-90 md:text-8xl items-start  tracking-wider ">
                <span className="text-lime-400 font-semibold md:text-8xl   text-[75px] lg:text-9xl"><SplitText
                  text="Digital"
                  className="text-lime-400 font-semibold md:text-8xl  text-[75px] lg:text-9xl"
                  delay={50}
                  duration={1.25}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 30 }}
                  to={{ opacity: 1, y: -12 }}
                  threshold={0.1}
                  textAlign="center"
                  onLetterAnimationComplete={handleAnimationComplete}
                  showCallback
                /> </span> <SplitText
                  text="Agency"
                  className="  lg:text-[130px] z-300 md:mt-0  md:text-8xl text-left  tracking-wider"
                  delay={50}
                  duration={1.25}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 200 }}
                  to={{ opacity: 1, y: -10 }}
                  threshold={0.1}
                  rootMargin="-100px"
                  textAlign="center"
                  onLetterAnimationComplete={handleAnimationComplete}
                  showCallback
                />
              </span>
            </h1>

            {/* Right info */}
            <div

              className="absolute right-78  lg:left-[65%] top-[43%]  -translate-y-1/2 hidden lg:text-sm lg:flex lg:flex-col
                       text-[18px] text-gray-400 w-55"
            >
              <BlurText
                text="© 2025"
                delay={200}
                animateBy="words"
                direction="top"
                onAnimationComplete={handleAnimationComplete}
                className="text-sm leading-5.5 mb-2 text-lime-400  "
              />

              <BlurText
                text="Agenz is a simple team uses aesthetic and minimalism"
                delay={300}
                animateBy="words"
                direction="top"
                onAnimationComplete={handleAnimationComplete}
                className="text-xl mb-8 leading-5.5  "
              />

            </div>

          </div>
        </div>



    </section></FadeContent>
  );
};

export default HeroSection;
