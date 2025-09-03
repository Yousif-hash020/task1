import React from 'react';

function Hero() {
  return (
    <>
      <div className="w-full min-h-[400px] sm:min-h-[450px] bg-[#F5F7FA] flex flex-col lg:flex-row flex-wrap justify-center items-center px-4 sm:px-8 lg:px-16 py-8 lg:py-12">
      
        <div className="max-w-[600px] px-4 py-6 lg:pr-8 mb-8 lg:mb-0 text-center lg:text-left">
          <h1 className="text-[44.55px] sm:text-4xl lg:text-5xl font-semibold text-gray-800 leading-[52.9px] mb-2">
            Lessons and insights
          </h1>
          <h1 className="text-[44.55px] sm:text-4xl lg:text-5xl font-semibold text-[#43A046] mb-4">
            from 8 years
          </h1>
          <p className=" sm:text-[11.14px] sm:leading-[16.71px]  text-gray-600 mb-6 max-w-md mx-auto ">
            Where to grow your business as a photographer: site or social media?
          </p>
         <button className="font-inter font-medium text-[11.14px] leading-[16.71px] text-center align-middle bg-[#43A046] text-white  py-2 px-4 hover:bg-[#24b47e] transition-colors">
  Register
</button>

        </div>

    
        <div className="w-[200px] sm:w-[240px] md:w-[272.16px] h-auto ml-35 max-sm:ml-10 sm:mr-6">
  <img
    src="./src/assets/images/Illustration.png"
    alt="Illustration"
    className="w-full h-auto object-contain opacity-100"
  />
</div>

      </div>
    </>
  );
}

export default Hero;