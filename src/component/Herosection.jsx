"use client";

import { useEffect, useState } from "react";
import ThreeScene from "./ThreeScene";

const Herosection = () => {
  const [lines, setLines] = useState([]);
  const [showModel, setShowModel] = useState(false);

  useEffect(() => {
    const count = Math.floor(window.innerWidth / 15);
    setLines(Array.from({ length: count }, (_, i) => i));

    // Reveal 3D model after curtain animation
    const timer = setTimeout(() => {
      setShowModel(true);
    }, 4000); // must match line animation duration

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col md:flex-row justify-around gap-6 items-center bg-black relative overflow-hidden">

      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/heroSectionVideo.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 z-[1]" />

      {/* Diagonal Light Shades */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[5]">
        <div className="absolute w-[150%] h-[30px] bg-gradient-to-r from-white/80 via-white/80 to-white/10 -rotate-45 top-[20%] left-[-50%] blur-3xl animate-diagonalLight" />
        <div
          className="absolute w-[150%] h-[30px] bg-gradient-to-r from-white/80 via-white/80 to-white/0 -rotate-45 top-[50%] left-[-50%] blur-3xl animate-diagonalLight"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute w-[150%] h-[30px] bg-gradient-to-r from-white/90 via-white/80 to-white/0 -rotate-45 top-[80%] left-[-50%] blur-3xl animate-diagonalLight"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Curtain Lines */}
      <div className="absolute inset-0 flex justify-center gap-1 z-20">
        {lines.map((i) => {
          const total = lines.length;
          const cls = i % 2 === 0 ? "up" : "down";

          return (
            <span
              key={i}
              className={`absolute w-4 h-full bg-yellow-400 opacity-80 ${cls}`}
              style={{ left: `${(i / total) * 100}%` }}
            />
          );
        })}
      </div>

      {/* Text Content */}
      {showModel && (
        <div
          className="relative z-30 w-[90%] md:w-[50%] md:ps-16 mt-30 md:mt-0
               flex items-center justify-start
               opacity-0 animate-modelReveal"
        >
          <div className="w-[80%] space-y-6">
            <h1 className="text-3xl md:text-5xl font-bold text-amber-400">
              Discover Our Upcoming Product
            </h1>

            <p className="text-lg md:text-xl font-light font-mono text-white">
              Get the right product at the right time.
            </p>

            <div className="inline-block min-w-[150px] px-6 py-3 mt-10
                      border border-amber-400 text-white
                      font-semibold text-center rounded-md shadow-lg">
              Coming Soon!
            </div>
          </div>
        </div>
      )}


      {/* 3D Model Reveal */}
      {showModel && (
        <div
          className="relative z-30 flex items-center justify-center
                    w-[320px] h-[380px]
                     md:w-[520px] md:h-[680px]
                     opacity-0 animate-modelReveal"
        >
          <div
            className="absolute inset-0 -z-10
                bg-[radial-gradient(circle,rgba(255,255,255,0.35)_0%,rgba(255,255,255,0.15)_35%,rgba(0,0,0,0)_70%)]
               blur-2xl"
          />
          <ThreeScene />
        </div>
      )}
    </div>
  );
};

export default Herosection;
