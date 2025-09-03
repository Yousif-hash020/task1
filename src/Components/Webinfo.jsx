import React from 'react'

function Webinfo() {
    return (
        <>
            <div className="bg-gray-50 py-8 sm:py-12 px-4 sm:px-6 ">
                <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 items-center">
                    <div className="ml-4 sm:ml-8 md:ml-24">
                        <h2 className="font-semibold text-black text-xl sm:text-2xl md:text-[25px] leading-6 sm:leading-[30px] max-sm:text-center">
                            Helping a local <br />
                            <span className="text-[#43A046]">business reinvent itself</span>
                        </h2>
                        <p className="mt-2 text-gray-600 text-xs sm:text-[11px] leading-4 sm:leading-[16px]  max-sm:text-center">
                            We reached here with our hard work and dedication
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 mt-4 sm:mt-0 max-sm:ml-42">
                        <div className="flex items-start space-x-3">
                            <img src="./src/assets/Icons/Icon(8).png" alt="Icon 1" className="w-6 sm:w-[32px] mt-2" />
                            <div>
                                <p className="text-base sm:text-[19.49px] leading-5 sm:leading-[25px] font-bold">2,245,341</p>
                                <p className="text-xs sm:text-[11px] leading-4 sm:leading-[16px] text-gray-600">Members</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-3">
                            <img src="./src/assets/Icons/Icon 5.png" alt="Icon 2" className="w-6 sm:w-[32px] mt-2" />
                            <div>
                                <p className="text-base sm:text-[19.49px] leading-5 sm:leading-[25px] font-bold">46,328</p>
                                <p className="text-xs sm:text-[11px] leading-4 sm:leading-[16px] text-gray-600">Clubs</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-3">
                            <img src="./src/assets/Icons/Icon (7).png" alt="Icon 3" className="w-6 sm:w-[32px] mt-2" />
                            <div>
                                <p className="text-base sm:text-[19.49px] leading-5 sm:leading-[25px] font-bold">828,867</p>
                                <p className="text-xs sm:text-[11px] leading-4 sm:leading-[16px] text-gray-600">Event Bookings</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-3">
                            <img src="./src/assets/Icons/Icon (6).png" alt="Icon 4" className="w-6 sm:w-[32px] mt-2" />
                            <div>
                                <p className="text-base sm:text-[19.49px] leading-5 sm:leading-[25px] font-bold">1,926,436</p>
                                <p className="text-xs sm:text-[11px] leading-4 sm:leading-[16px] text-gray-600">Payments</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Webinfo