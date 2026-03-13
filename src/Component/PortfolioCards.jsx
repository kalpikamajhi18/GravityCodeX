import { Link } from "react-router-dom"
import React from "react"
import { IoIosArrowRoundForward } from "react-icons/io"
import ShinyText from "../Animation/ShinyText"

const PortfolioCards = ({ image, name, role, description, link }) => {
  return (
   
    <div className='w-85 h-125 border border-white/70 rounded-4xl p-2 flex flex-col gap-2.5 justify-between text-amber-50 items-start'>
       
      <div className='h-[55%] w-full bg-red-500 rounded-4xl overflow-hidden'>
        <img src={image} alt={name} className='w-full h-full object-cover' />
      </div>

      <div className='pl-3.5 flex flex-col items-start gap-3 justify-between'>
        
        <h1 className='text-2xl font-bold bg-linear-to-r from-white to-white/30 bg-clip-text text-transparent'>
          {name}
        </h1>

        <h3>{role}</h3>

        <p className='text-amber-50/50'>{description}</p>

       

      </div>
       <div className="bg-amber-50/20 ml-3.5 border-amber-50/50 rounded-xl">
          <Link to={link}>
            <button className='border bg-[#7ccf00] flex items-center font-bold overflow-hidden bg-linear-to-r from-white to-white/30 bg-clip-text text-transparent py-1.5 px-3 cursor-pointer text-[16px]'>
              View Portfolio
              <IoIosArrowRoundForward className='text-amber-50 w-8 h-8' />
            </button>
          </Link>
        </div>
    </div>
  )
}

export default PortfolioCards