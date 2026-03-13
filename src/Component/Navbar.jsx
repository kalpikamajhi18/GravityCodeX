import React, { useState } from 'react'
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowRoundForward } from "react-icons/io";
import { IoMdMenu } from "react-icons/io";
import { Link } from 'react-router-dom';
import About from '../Pages/About';
import HomePage from '../Pages/HomePage';

const Navbar = () => {
const menuItems = [
  { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
  { label: 'About', ariaLabel: 'Learn about us', link: '/about' },
  { label: 'Services', ariaLabel: 'View our services', link: '/services' },
  { label: 'Contact', ariaLabel: 'Get in touch', link: '/contact' }
];
const socialItems = [
  { label: 'Twitter', link: 'https://twitter.com' },
  { label: 'GitHub', link: 'https://github.com' },
  { label: 'LinkedIn', link: 'https://linkedin.com' }
];
    const [menuOpen, setMenuOpen] = useState(false)
    return (
        <>
        
            <nav className='w-full fixed z-50 h-18 bg-black text-amber-50 md:px-3 lg:px-8 px-2 sm:px-3 flex items-center justify-between'>
                <div className=' w-1/2 lg:w-1/3 h-full flex '>
                    <img src="Gravity_codex_logo.png" alt="" className='h-full w-50 sm:w-40 object-cover -ml-4' />


                </div>
                <div className='lg:w-1/3 w-1/2  hidden  items-center justify-between sm:visible sm:flex '>
                    <ul className='sm:invisible w-full  invisible h-full flex-none items-center justify-between md:invisible  lg:visible sm:flex '>
                        <li className=' relative hover:text-lime-400 cursor-pointer flex items-center gap-1 group '><span>All Pages</span><span className=" cursor-pointer flex items-center"> <IoIosArrowDown />

                            <ul className="absolute top-8 left-0 bg-black text-white w-44  opacity-0 invisible group-hover:visible group-hover:opacity-100   transition-all duration-200 z-500 rounded-lg shadow-lg py-2">
                               <Link to="HomePage"> <li className="px-4 py-2 hover:text-lime-400 cursor-pointer">Home</li></Link>
                               <Link to="/servics" ><li className="px-4 py-2 hover:text-lime-400 cursor-pointer">Services</li></Link>
                                <li className="px-4 py-2 hover:text-lime-400 cursor-pointer">Contact</li>
                                
                               
                            </ul>
                        </span>
                        </li>

                        <Link to="/about" ><li className='hover:text-lime-400 cursor-pointer'>About </li></Link>
                        <Link to="/pricing"><li className='hover:text-lime-400 cursor-pointer'>Pricing</li></Link>
                        <Link to="/blog"><li className='hover:text-lime-400 cursor-pointer'>Blogs</li> </Link>
                    </ul>
                </div>
                <div className='md:w-1/3 w-1/2 h-full  flex items-center justify-end sm:gap-2  md:gap-4  '>
                
                  <Link to={"https://wa.me/918770197500"}>  <button className='bg-white text-black px-2 py-4 sm:px-2 lg:font-normal sm:py-1 sm:h-12 sm:gap-1 sm:text-[14px] rounded-4xl flex  items-center gap-2  invisible sm:visible sm:flex sm:items-center bold sm:justify-center cursor-pointer  
                     '> CONTACT US<IoIosArrowRoundForward className='text-2xl bg-black text-amber-50 w-9 h-9 rounded-[50%] ' /></button> </Link>
                    <IoMdMenu className='text-5xl sm:text-5xl lg:hidden cursor-pointer md:visible visible sm:visible   lg:flex-none' onClick={() => setMenuOpen(true)} />
                </div>
                {/* Mobile Menu */}
                <div className={`fixed top-0 right-0 h-screen w-64 bg-black text-white z-999 transform transition-transform duration-300  ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
                >
                    {/* Close Button */}
                    <div className="flex justify-end p-4">
                        <button
                            className="text-3xl"
                            onClick={() => setMenuOpen(false)}
                        >
                            ✕
                        </button>
                    </div>
                    {/* Menu Links */}
                    <ul className="flex flex-col gap-6 items-center mt-10 text-lg ">
                        <Link to="HomePage"><li className=" hover:text-lime-400 cursor-pointercursor-pointer">Home</li></Link>
                        <Link to="/about" ><li className=" cursor-pointer">About</li></Link>
                        <Link to="/pricing"><li className=" cursor-pointer">Pricing</li></Link>

                        <li className=" cursor-pointer">Blogs</li>
                    </ul>
                </div>
            </nav>




        </>
    )
}

export default Navbar
