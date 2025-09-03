import React from 'react'

function Card({ paragrhph, src }) {
  return (

    <div className="relative w-[256.15px]">
     
      <div className="overflow-hidden">
        <img
          src={src}
          alt="Card"
          className="w-[256.15px] h-[199.07px] rounded-[5.57px] object-cover opacity-100"
        />
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 -bottom-8">
        <div className="bg-[#F5F7FA] rounded-[5.57px] shadow-[0px_5.57px_11.14px_rgba(171,190,209,0.4)] px-[11.14px] py-[11.14px] w-[220.65px] h-[123.55px] flex flex-col justify-center items-center gap-[11.14px] text-center">
          <h3 className="font-inter font-semibold text-[13.92px] leading-[19.49px] text-gray-800">
            {paragrhph}
          </h3>
          <a
            href="#"
            className="inline-flex items-center gap-2 font-inter font-semibold text-[13.92px] leading-[19.49px] text-[#43A046]  align-middle"
          >
            Read more <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default Card


