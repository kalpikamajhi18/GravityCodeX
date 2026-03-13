import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { IoIosArrowRoundForward } from "react-icons/io";
import ShinyText from "../Animation/ShinyText";
import { div } from "framer-motion/client";

const WhyChoseUs = () => {
    return (
        <div className=" flex justify-center bg-black flex-col items-center">
            <div className="  flex items-center  w-fit sm:text-3xl   lg:text-xl justify-center  px-4 py-2.5 rounded-full bg-white/10 border border-white/20  text-2xl">
                <ShinyText
                    text="Why Chose Us"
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
            <section className="bg-[#000000] text-white py-15  px-6 md:px-20">


                {/* ===== About Section ===== */}
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* Left Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="absolute -inset-2 bg-black blur-2xl opacity-30 rounded-3xl"></div>
                        <img
                            src="https://plus.unsplash.com/premium_photo-1768817935761-1de6ab5459be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTB8fGNvZGluZyUyMGltZnxlbnwwfHwwfHx8MA%3D%3D"
                            alt="tech"
                            className="relative rounded-3xl shadow-2xl"
                        />
                    </motion.div>

                    {/* Right Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col items-start"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            We Build <span className="text-transparent bg-clip-text bg-lime-400">Digital Gravity</span>
                        </h2>

                        <p className="text-gray-400 mb-6 leading-relaxed">
                            GravityCodex is a modern tech studio that designs powerful websites, scalable web apps, and creative digital experiences.
                            We don't just write code — we give brands gravity in the digital space.
                        </p>
                        <div className="bg-amber-50/20 border-amber-50/50 rounded-xl ">

                            <button className='border bg-[#7ccf00] flex items-center  w-fit font-bold overflow-hidden bg-linear-to-r from-white to-white/30 bg-clip-text text-transparent py-1.5 px-3 cursor-pointer text-[16px]'>
                                Explore Our Works
                                <IoIosArrowRoundForward className='text-amber-50 w-8 h-8' />
                            </button>
                        </div>
                    </motion.div>
                </div>


                {/* ===== Why Choose Us ===== */}
                <div className="mt-28 text-center">
                    <h3 className="text-3xl md:text-4xl font-bold mb-14">
                        Why Choose <span className="text-lime-400">GravityCodex?</span>
                    </h3>

                    <div className="grid md:grid-cols-4 gap-8">

                        {/* Card 1 */}
                        <div className="p-8 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl hover:-translate-y-2 hover:shadow-blue-500/30 hover:shadow-2xl transition duration-300">
                            <h4 className="text-xl font-semibold mb-4"> High Performance</h4>
                            <p className="text-gray-400 text-sm">
                                Optimized architecture & blazing fast loading experience.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="p-8 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl hover:-translate-y-2 hover:shadow-purple-500/30 hover:shadow-2xl transition duration-300">
                            <h4 className="text-xl font-semibold mb-4">Modern UI</h4>
                            <p className="text-gray-400 text-sm">
                                Clean, responsive & interactive user interfaces.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="p-8 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl hover:-translate-y-2 hover:shadow-blue-500/30 hover:shadow-2xl transition duration-300">
                            <h4 className="text-xl font-semibold mb-4">Scalable Code</h4>
                            <p className="text-gray-400 text-sm">
                                Future-ready structure that grows with your business.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="p-8 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl hover:-translate-y-2 hover:shadow-purple-500/30 hover:shadow-2xl transition duration-300">
                            <h4 className="text-xl font-semibold mb-4"> Client First</h4>
                            <p className="text-gray-400 text-sm">
                                Transparent communication & dedicated support.
                            </p>
                        </div>

                    </div>
                </div>

            </section>

        </div>
    );
};

export default WhyChoseUs;