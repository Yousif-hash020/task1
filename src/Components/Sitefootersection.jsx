import React from 'react';

const Sitefootersection = () => {
    const logos = [
        '/src/assets/images/Logo (1).png',
        '/src/assets/images/Logo (2).png',
        '/src/assets/images/Logo (3).png',
        '/src/assets/images/Logo (4).png',
        '/src/assets/images/Logo (5).png',
        '/src/assets/images/Logo (6).png',
    ];

    return (
        <>
            <div className="py-12 px-4 sm:px-6">
                <div className="max-w-7xl  flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="w-full md:w-1/2 mb-6 md:mb-0 flex justify-center">
                        <img
                            src="./src/assets/images/pana.jpg"
                            alt="Footer illustration"
                            className="w-[308px] h-[302px] ml-70 max-md:ml-0"
                        />
                    </div>
                    <div className="w-full md:w-1/2 text-center md:text-left">
                        <h3 className="text-[25px] leading-[30.5px] font-semibold mb-4">
                            How to design your site footer like <br />
                            we did
                        </h3>
                        <p className="text-[11px] leading-[16.71px] mr-0 sm:mr-10 md:mr-40 mb-6">
                            Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque elit erat a magna. Donec quis erat at libero ultrices mollis. In hac habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur quis massa. Praesent felis est, finibus et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus ipsum id gravida.
                        </p>
                        <button className="bg-[#43A046] text-white px-6 py-2  text-[11px] leading-[16.71px] font-medium block md:inline-block mx-auto md:mx-0">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-center items-center bg-[#F5F7FA] py-8 px-4 sm:px-6">
                <div className="flex-shrink-0 mb-6 md:mb-0 md:mr-8">
                    <img
                        src="./src/assets/images/image 9.png"
                        alt="Customer testimonial illustration"
                        className="w-[226px] h-[226px]"
                    />
                </div>
                <div className="max-w-[520px] text-center md:text-left">
                    <p className="text-[11px] leading-[16.71px] mb-4">
                        Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue ultrices, quis tristique nulla sodales. Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim sapien, vitae placerat ante feugiat eget. Quisque vulputate odio neque, eget efficitur libero condimentum id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.
                    </p>
                    <h2 className="text-[#43A046] mt-1">Tim Smith</h2>
                    <p className="text-[11px] leading-[16.71px]">
                        British Dragon Boat Racing Association
                    </p>
                    <div className="flex flex-wrap justify-center md:justify-start gap-x-8 gap-y-4 mt-4">
                        {logos.map((logo, index) => (
                            <img
                                key={index}
                                src={logo}
                                alt={`Customer logo ${index + 1}`}
                                className="w-[25px] h-[25px]"
                            />
                        ))}
                        <a href="#" className="inline-block text-[#43A046] text-[13px] leading-[19.5px]">
                            Meet all customers →
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Sitefootersection;
