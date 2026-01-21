"use client";

import React from 'react'

const Cardsection = () => {
    return (
        <div className="w-full min-h-[700px] py-30 md:py-0 bg-black flex flex-col items-center justify-center">
            <div className="w-full h-[20%] flex items-center justify-center">
                <h1 data-aos="fade-up" className="text-white text-3xl font-bold">
                    Our Trending Products
                </h1>
            </div>

            <div className="w-full h-full md:h-[60%] flex flex-col md:flex-row items-center justify-center gap-8 p-5 mt-5">

                {/* Card */}
                <div data-aos="fade-up" className="group w-[70%] md:w-[20%] h-[300px] md:h-[400px]  rounded-2xl overflow-hidden border border-amber-400 relative transform transition duration-500 hover:scale-105 hover:shadow-[0_0_30px_rgba(251,191,36,0.6)]">
                    <img
                        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
                        alt="Product"
                        className="w-full h-full object-cover"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
                        <h2 className="text-white text-xl font-semibold">
                            Smart Watch
                        </h2>
                    </div>
                </div>

                {/* Card */}
                <div data-aos="fade-up" className="group w-[70%] md:w-[20%] h-[300px] md:h-[400px] rounded-2xl overflow-hidden border border-amber-400 relative transform transition duration-500 hover:scale-105 hover:shadow-[0_0_30px_rgba(251,191,36,0.6)]">
                    <img
                        src="https://i.ebayimg.com/images/g/HsoAAOSwlTVmUIVC/s-l1200.jpg"
                        alt="Product"
                        className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
                        <h2 className="text-white text-xl font-semibold">
                             Casual Watches
                        </h2>
                    </div>
                </div>

                {/* Card */}
                <div data-aos="fade-up" className="group w-[70%] md:w-[20%] h-[300px] md:h-[400px] rounded-2xl overflow-hidden border border-amber-400 relative transform transition duration-500 hover:scale-105 hover:shadow-[0_0_30px_rgba(251,191,36,0.6)]">
                    <img
                        src="https://www.swisstimehouse.com/134132-medium_default/fastrack-38058pp01-mens-watch.jpg"
                        alt="Product"
                        className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
                        <h2 className="text-white text-xl font-semibold">
                           Rugged Watches
                        </h2>
                    </div>
                </div>

            </div>
        </div>

    )
}

export default Cardsection
