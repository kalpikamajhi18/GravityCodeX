import React from "react";

const FooterImg = () => {
  return (
    <footer className="relative  bg-black  text-gray-400 overflow-hidden h-[20%]">
      
      {/* Background Big Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 className="text-[180px] md:text-[260px] mt-8 font-semibold bg-linear-to-b from-gray-400 to-gray-800 bg-clip-text text-transparent opacity-20 select-none">
          agency
        </h1>
      </div>

      {/* Bottom Line */}
      <div className="relative border-t border-gray-800 mt-130"></div>

      {/* Footer Bottom Content */}
      <div className="relative flex justify-between items-center px-6 md:px-16 py-6 text-sm">
        <p>© 2025 Agency. All Right Reserved</p>

        <button className="hover:text-white transition duration-300">
          Back to top ↑
        </button>
      </div>
    </footer>
  );
};

export default FooterImg;
