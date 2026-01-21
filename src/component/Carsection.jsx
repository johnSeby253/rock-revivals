"use client";
import React from 'react'

const Carsection = () => {
    return (
        <div className='w-full h-[550px] flex items-center justify-center bg-black'>
            {/* <div className="w-[40%] h-full bg-amber-200"></div> */}
            <div className="w-full h-full relative overflow-hidden">
                {/* Background video */}
                <video
                    className="absolute top-0 right-0 w-full h-full  object-cover"
                    src="/carVideo.mp4"  // replace with your video path
                    autoPlay
                    muted
                    loop
                    playsInline
                />

                {/* Optional overlay or content */}
                <div  className="absolute top-0 left-0 w-full h-full bg-black/60 flex flex-col gap-5 items-center justify-center md:justify-center">
                    <h2 data-aos="fade-up" className="text-white text-4xl font-bold">Time Creates Speed...</h2>
                    <p data-aos="fade-up" className='text-xl font-semibold text-amber-400 text-center'>Precision that moves as fast as you do.Designed to keep pace with your ambition.</p>
                </div>
            </div>



        </div>
    )
}

export default Carsection
