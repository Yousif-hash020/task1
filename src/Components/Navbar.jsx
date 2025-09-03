import React, { useState } from 'react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <div className="flex justify-between items-center px-4 sm:px-6 lg:px-8 py-4 bg-white shadow-md">
        
        <div className="flex items-center">
          <ul className="flex items-center gap-x-2 font-semibold text-lg sm:text-xl lg:ml-10">
            <li>
              <a href="#" className="flex items-center">
              <img src="./src/assets/images/w-logo.png" alt="" />
              </a>
            </li>
          </ul>
        </div>

       
        <div className="lg:hidden">
          <button
            onClick={toggleMenu}
            className="text-gray-800 focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>


        <div
          className={`${
            isOpen ? 'flex' : 'hidden'
          } lg:flex flex-col lg:flex-row absolute lg:static top-16 left-0 w-full lg:w-auto bg-white lg:bg-transparent shadow-lg lg:shadow-none px-4 py-4 lg:px-0 lg:py-0 z-50 lg:items-center gap-y-4 lg:gap-x-6 xl:gap-x-8 mr-0 lg:mr-10 transition-all duration-300`}
        >
          <ul className="flex flex-col lg:flex-row items-center gap-y-4 lg:gap-x-6 xl:gap-x-8">
  {["Home", "Features", "Community", "Blog", "Pricing"].map((item, index) => (
    <li key={index}>
      <a
        href="#"
        className="font-inter font-medium text-[11.14px] leading-[16.71px] text-center  py-2 rounded-md "
      >
        {item}
      </a>
    </li>
  ))}
  <li>
    <a
      href="#"
      className="bg-[#43A046] text-[11.14px] leading-[16.71px] text-white font-semibold py-2 px-4 sm:px-6 "
    >
      Register Now  →
    </a>
  </li>
</ul>

        </div>
      </div>
    </>
  );
}

export default Navbar;