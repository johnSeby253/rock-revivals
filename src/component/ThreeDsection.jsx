"use client";

import React from "react";
import ThreeScene from "./ThreeScene";
import { ChevronsDown } from "lucide-react";

const ThreeDsection = () => {
    return (
        <div className="relative w-full h-[80vh] md:h-screen overflow-hidden">

            {/* 🎥 Background Video */}
            <video
                className="absolute inset-0 w-full h-full object-cover"
                src="/heroSectionVideo.mp4"
                autoPlay
                loop
                muted
                playsInline
            />

            {/* 🎬 Cinematic Vignette Gradient */}
            {/* Strong top & bottom vignette */}
            <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_35%,rgba(0,0,0,0.6)_60%,rgba(0,0,0,0.85)_80%,rgba(0,0,0,0.95)_100%)]" />

            {/* 🌟 Yellow Glow Behind Model */}
            <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                <div
                    className="w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full 
               bg-[radial-gradient(circle,rgba(255,255,255,0.35)_0%,rgba(255,255,255,0.15)_35%,rgba(0,0,0,0)_70%)]
               blur-2xl"
                />
            </div>


            {/* 🕰️ Three.js Model */}
            <div className="absolute inset-0 z-30">
                <ThreeScene />
            </div>

            {/* ⬇️ CTA Button */}
            <div className="absolute bottom-10 w-full flex justify-center z-40">
                <button
                    onClick={() =>
                        window.scrollBy({
                            top: 200,
                            behavior: "smooth",
                        })
                    }
                    className="w-[80%] sm:w-[15%] h-[50px] flex items-center justify-center gap-3 
                     rounded-lg border border-amber-500 bg-black/70 text-white font-bold 
                     hover:bg-black transition-all text-lg backdrop-blur-md"
                >
                    <p>Explore More</p>
                    <ChevronsDown size={34} color="gold" />
                </button>
            </div>

        </div>
    );
};

export default ThreeDsection;
