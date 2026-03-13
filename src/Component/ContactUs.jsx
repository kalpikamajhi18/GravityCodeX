import React from 'react'
import { Link } from 'react-router-dom'

const ContactUs = () => {
    return (
        <div>
            <section className="min-h-[40vh] lg:min-h-[80vh]  bg-black relative text-amber-50 flex items-center px-4 py-12 sm:px-6 md:px-12 lg:px-20">

                <div className="flex flex-col lg:flex-row lg:-mt-35 gap-7 w-full items-start lg:items-center justify-between">

                    {/* Left Content */}
                    <div className='flex flex-col gap-6 w-full lg:w-1/2'>

                        {/* Label */}
                        <div className="flex items-center gap-2 text-sm sm:text-base md:text-lg lg:text-xl text-amber-50">
                            <span className="w-2 h-2 bg-lime-500 rounded-full"></span>
                            <span className="tracking-wider  bg-linear-to-r from-white  to-white/30 
               bg-clip-text text-transparent">CONTACT US</span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl  bg-linear-to-r from-white  to-white/30 
               bg-clip-text text-transparent md:text-5xl lg:text-6xl xl:text-7xl leading-tight tracking-wide">
                            Let’s Discuss Your <br />
                            <span className="text-lime-700">Next Project</span>
                        </h1>
                    </div>

                    {/* Right Content */}
                    <div className="flex flex-col lg:absolute lg:left-[50%] lg:top-[60%] items-start lg:items-center gap-6 w-full lg:w-1/2 lg:text-center">

                        <p className="text-base sm:text-lg md:text-xl  bg-linear-to-r from-white  to-white/30 
               bg-clip-text text-transparent lg:text-lg xl:text-2xl  max-w-xl">
                            Subtly align sites with sustainable values like eco-friendliness
                            and long-term thinking. Rough rock
                        </p>

                       <Link to={"https://wa.me/918770197500"}><button className="bg-lime-500 text-black px-6 sm:px-8 py-3 text-sm sm:text-base md:text-lg lg:text-lg xl:text-xl cursor-pointer rounded-2xl flex items-center gap-2 font-semibold hover:bg-lime-400 transition">
                            Contact Us
                            <span>→</span>
                        </button></Link> 
                    </div>

                </div>
            </section>
        </div>
    )
}

export default ContactUs
