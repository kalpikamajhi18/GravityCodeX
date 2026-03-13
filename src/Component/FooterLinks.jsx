import React from "react";
import { motion } from "framer-motion";
import { FaLongArrowAltRight, FaInstagram, FaLinkedinIn, FaGithub, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

const FooterLinks = () => {
  return (
    <footer className="relative bg-black bottom-0 text-amber-50">
      <div className="bg-black/90 backdrop-filter backdrop-blur-4xl bg-opacity-100 absolute w-full z-40">
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12">

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-lime-400 inline-block"></span>
              Links
            </h3>

            {/* Social Media Icons */}
            <div className="flex gap-4 mt-6">
              <Link to={"https://www.instagram.com/gravitycodex/"} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-lime-400 hover:text-black transition">

                <FaInstagram />
              </Link>

              <Link to={"linkedin.com/in/gravity-codex-57b7a13a5"} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-lime-400 hover:text-black transition">

                <FaLinkedinIn />
              </Link>

              <Link to={"https://github.com/gravityxagency-lab"} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-lime-400 hover:text-black transition">
                
                <FaGithub />
              </Link>
            <Link to={"https://x.com/GravityX_12"}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-lime-400 hover:text-black transition">
             
                <FaTwitter /> </Link>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h3 className="text-white font-semibold mb-6">Menu</h3>
            <ul className="space-y-3">
              <li className="hover:text-lime-400 cursor-pointer">Home</li>
              <li className="hover:text-lime-400 cursor-pointer">Services</li>
              <li className="hover:text-lime-400 cursor-pointer">Projects</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-6">Legal</h3>
            <ul className="space-y-3">
              <li className="hover:text-lime-400 cursor-pointer">Pricing</li>
              <li className="hover:text-lime-400 cursor-pointer">Privacy Policy</li>
              <li className="hover:text-lime-400 cursor-pointer">Contact Us</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-6">Newsletter</h3>

            <div className="flex items-center border-b border-gray-700 pb-2">
              <input
                type="email"
                placeholder="Enter Your Email"
                className="bg-transparent outline-none text-sm w-full placeholder-gray-500"
              />
              <button className="bg-lime-400 text-black p-3 ml-3 rounded-3xl hover:bg-lime-300 transition">
                <FaLongArrowAltRight />
              </button>
            </div>

            <p className="text-sm text-gray-500 mt-4">
              Sign up to learn about AI in the business world
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default FooterLinks;