import React from "react";
import ScrollFloat from "../Animation/ScrollFloat";
import ShinyText from "../Animation/ShinyText";

const AboutUs = () => {
  return (
    <section className="relative w-full bg-black text-white overflow-hidden py-20 px-6 md:px-16">

      {/* Blurred Background Text */}
      <div className="absolute inset-0  -top-64 flex items-center justify-center pointer-events-none">
        <h1 className="text-[80px] sm:text-[140px]    md:text-[180px] font-bold text-white/5 tracking-tight select-none lg:absolute lg:top-5">

          AGNCFY
        </h1>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center">

        {/* About Pill */}
        <div className="flex items-center gap-2 px-5 lg:text-xl py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-12">

          <ShinyText
            text="★ About Us"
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

        {/* Description Text */}
        <div className="max-w-3xl">
          <ScrollFloat
            animationDuration={1}
            ease="power3.out"
            stagger={0.02}
            className="text-2xl md:text-4xl font-medium leading-relaxed"
          >
            We help ambitious brands and startups build digital products that
            stand out and scale. We believe in working smart, building fast,
            and designing with purpose.
          </ScrollFloat>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-white/10 my-20 lg:my-0"></div>

        {/* Stats Section */}
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16 max-w-6xl mx-auto">

            {/* Stat 1 */}
            <div className="flex flex-col items-center text-center group py-2">
              <p className="text-xl sm:text-sm text-white/50 uppercase tracking-widest">
                Projects Launched
              </p>

              <div className="h-px w-16 sm:w-full bg-white/10 my-6 lg:my-8"></div>

              <h3 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold 
                     group-hover:scale-110 transition duration-300">
                140+
              </h3>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center text-center group py-2">
              <p className="text-xl sm:text-sm text-white/50 uppercase tracking-widest">
                Years Of Experience
              </p>

              <div className="h-px w-16 sm:w-full bg-white/10 my-6 lg:my-8"></div>

              <h3 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold 
                     group-hover:scale-110 transition duration-300">
                10+
              </h3>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center text-center group py-2">
              <p className="text-xl sm:text-sm text-white/50 uppercase tracking-widest">
                Happy Clients
              </p>

              <div className="h-px w-16 sm:w-full bg-white/10 my-6 lg:my-8"></div>

              <h3 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold 
                     group-hover:scale-110 transition duration-300">
                50+
              </h3>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
