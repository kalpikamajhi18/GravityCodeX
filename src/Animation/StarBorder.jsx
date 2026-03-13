import React from 'react';

const StarBorder = ({
  as: Component = 'button',
  className = '',
  color = 'white',
  speed = '6s',
  thickness = 1,
  children,
  ...rest
}) => {
  return (
    <Component
      className={`relative inline-block overflow-hidden rounded-[30px] ${className}`}
      style={{
        padding: `${thickness}px 0`,
        ...rest.style
      }}
      {...rest}
    >
      
      <div
        className="absolute  w-[300%] h-[50%] opacity-70 -top-2.5 left-[-250%] rounded-2xl animate-star-movement-top z-0"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 10%)`,
          animationDuration: speed
        }}
      ></div>
      <div className="relative z-10  bg-black border border-gray-800 text-white text-center text-[16px] py-3 px-8 rounded-[20px]">
        {children}
      </div>
    </Component>
  );
};

export default StarBorder;


