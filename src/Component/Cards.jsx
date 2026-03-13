import React, { useState } from 'react'
import Antigravity from '../Animation/Antigravity'

const Cards = ({ content }) => {
  const [hovered, setHovered] = useState(false)

  return (
    <div className=" w-full flex flex-col text-[#ffffff90] border-b  lg:border-[#ffffff90] lg:w-1/4  lg:border-r
    "  onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}>
 <Antigravity
 active={hovered}
 count={300}
    magnetRadius={5}
    ringRadius={21}
    waveSpeed={0.4}
    waveAmplitude={1}
    particleSize={1.5}
    lerpSpeed={0.05}
    color="#7a7a7a"
    particleVariance={1}
    rotationSpeed={0}
    depthFactor={1}
    pulseSpeed={3}
    particleShape="tetrahedron"
    fieldStrength={10} 
      />
      
      <div className="flex justify-center pt-8">
        <img
          src={content.img}
          alt=""
          className="h-36"
        />
      </div>

      {/* Content */}
      <div className="px-6 pt-6 pb-8">
        <h2 className="text-sm">
          {content.Number}
        </h2>

        <h1 className="text-2xl  pt-2 text-white">
          {content.service}
        </h1>

        <p className="  pt-3">
          {content.para}
        </p>
      </div>
    </div>
  )
}

export default Cards
