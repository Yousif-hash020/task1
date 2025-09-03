import React from 'react';
import { FaInstagram, FaTwitter, FaYoutube, FaPaperPlane } from "react-icons/fa";

function Footer() {
  return (
    <>
      <div className="flex flex-col sm:flex-row justify-center items-center w-full h-auto bg-[#263238] text-white p-6">
      
        <div className="m-4 mr-4.4 sm:mr-40 pt-6 w-full sm:w-auto text-center">
          <img src="./src/assets/images/Nex.png" alt="" className="mb-4 mx-auto " />
          <p className="text-[9.74px] leading-[13.93px] font-regular">
            Copyright © 2020 Landify UI Kit.
          </p>
          <p className="text-[9.74px] leading-[13.93px] font-regular mb-4">
            All rights reserved
          </p>

          <div className="flex justify-center gap-4 mt-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="w-5 h-5 text-white" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter className="w-5 h-5 text-white" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
              <FaYoutube className="w-5 h-5 text-white" />
            </a>
          </div>
        </div>

        {/* Company Section */}
        <div className="mr-0 sm:mr-28 w-full sm:w-auto text-center sm:text-left">
          <ul className="mt-12 gap-y-4">
            <li className="text-[14px] leading-[19.5px] font-semibold mb-4">
              <a href="">Company</a>
            </li>
            <li className="text-[9.74px] leading-[13.93px] font-regular mb-2">
              <a href="">About us</a>
            </li>
            <li className="text-[9.74px] leading-[13.93px] font-regular mb-2">
              <a href="">Blog</a>
            </li>
            <li className="text-[9.74px] leading-[13.93px] font-regular mb-2">
              <a href="">Contact us</a>
            </li>
            <li className="text-[9.74px] leading-[13.93px] font-regular mb-2">
              <a href="">Pricing</a>
            </li>
            <li className="text-[9.74px] leading-[13.93px] font-regular mb-2">
              <a href="">Testimonials</a>
            </li>
          </ul>
        </div>

        {/* Support Section */}
        <div className="w-full sm:w-auto text-center sm:text-left">
          <ul className="mt-12 gap-y-4">
            <li className="text-[14px] leading-[19.5px] font-semibold mb-4">
              <a href="">Support</a>
            </li>
            <li className="text-[9.74px] leading-[13.93px] font-regular mb-2">
              <a href="">Help center</a>
            </li>
            <li className="text-[9.74px] leading-[13.93px] font-regular mb-2">
              <a href="">Terms of service</a>
            </li>
            <li className="text-[9.74px] leading-[13.93px] font-regular mb-2">
              <a href="">Legal</a>
            </li>
            <li className="text-[9.74px] leading-[13.93px] font-regular mb-2">
              <a href="">Privacy policy</a>
            </li>
            <li className="text-[9.74px] leading-[13.93px] font-regular mb-2">
              <a href="">Status</a>
            </li>
          </ul>
        </div>

     
        <div className="ml-0 sm:ml-35 w-full sm:w-auto text-center sm:text-left ">
          <ul className="mb-7 gap-y-4 max-sm:mt-6">
            <li className="text-[14px] leading-[19.5px] font-semibold mb-4 ml-0  sm:ml-1">
              <a href="">Stay up to date</a>
            </li>
            <div className="flex items-center bg-gray-600 rounded-lg p-0.5 w-[177px] h-[27.8px] mx-auto sm:mr-24 sm:mx-0">
              <input
                type="text"
                placeholder="Your email address"
                className="bg-transparent text-white placeholder-gray-400 text-[9.74px] leading-[13.92px] font-medium border-none outline-none w-full focus:outline-none px-2"
              />
              <FaPaperPlane className="w-4 h-4 text-white mr-2 cursor-pointer" />
            </div>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Footer;
