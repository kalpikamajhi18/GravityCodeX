import { div } from 'framer-motion/client'
import React from 'react'
import ShinyText from '../Animation/ShinyText'
import MagicBento from '../Animation/MagicBento'

const OurProcess = () => {
    return (
        <div className='relative w-full min-h-screen bg-black  px-2 py-6'>
            <section className="flex flex-col md:items-start items-center w-full min-h-screen bg-black text-white rounded-3xl border border-amber-50 px-6 py-12 overflow-hidden">

                {/* dotted background */}
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] bg-size-[24px_24px]"></div>

                {/* top label */}
                <div className="  flex items-center sm:text-3xl lg:text-xl justify-center  px-4 py-2.5 rounded-full bg-white/10 border border-white/20  text-2xl">
                    <ShinyText
                        text="≈  Our Process"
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

                {/* heading */}
                <div className="relative z-10 mt-10   bg-linear-to-r from-white  to-white/30 
               bg-clip-text text-transparent max-w-xl">
                    <h1 className="text-4xl font-serif leading-tight sm:text-5xl md:text-6xl ">
                        The Journey to a
                        <br />
                        <span className="font-sans font-semibold">Successful Product</span>
                    </h1>

                    <p className="mt-6 bg-linear-to-r from-white  to-white/30 
               bg-clip-text text-transparent max-w-xl sm:text-xl md:text-2xl md:mt-0">
                        We keep things lean and collaborative — so ideas go from concept to launch without the chaos.
                    </p>
                </div>

                {/* cards container */}
                <div className="flex relativex   flex-col md:flex-wrap md:flex-row  z-10 mt-5 sm:mt-13 gap-8">
<MagicBento 
  textAutoHide={true}
  enableStars
  enableSpotlight
  enableBorderGlow={true}
  enableTilt={false}
  enableMagnetism={false}
  clickEffect
  spotlightRadius={400}
  particleCount={12}
  glowColor="132, 0, 255"
  disableAnimations={false}
/>


                </div>
            </section>

        </div>
    )
}

export default OurProcess
