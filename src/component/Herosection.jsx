"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const Herosection = () => {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    const count = Math.floor(window.innerWidth / 15);
    setLines(Array.from({ length: count }, (_, i) => i));
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col  md:flex-row justify-center gap-6 items-center bg-black relative overflow-hidden">
      
      {/* Diagonal White Shade */}
 {/* Diagonal Light Shade */}
<div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
  <div className="absolute w-[150%] h-[30px] bg-gradient-to-r from-white/80 via-white/80 to-white/10 -rotate-45 top-[20%] left-[-50%] blur-3xl animate-diagonalLight" />
  <div className="absolute w-[150%] h-[30px] bg-gradient-to-r from-white/80 via-white/80 to-white/0 -rotate-45 top-[50%] left-[-50%] blur-3xl animate-diagonalLight" style={{ animationDelay: '1s' }} />
  <div className="absolute w-[150%] h-[30px] bg-gradient-to-r from-white/90 via-white/80 to-white/0 -rotate-45 top-[80%] left-[-50%] blur-3xl animate-diagonalLight" style={{ animationDelay: '2s' }} />
</div>



      {/* Curtain lines (all animate) */}
      <div className="absolute inset-0 flex justify-center gap-1">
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

      <div className="w-[90%] mt-50 md:mt-0 md:w-[50%] h-full flex items-center justify-start">
        <div className="w-[80%] space-y-6">
          <h1 data-aos="fade-up" className="text-5xl font-bold text-amber-400">
            Discover Our Upcoming Product
          </h1>
          <p data-aos="fade-up" className="text-xl font-light font-mono text-white">
            Get the right product at the right time.
          </p>
          <div data-aos="fade-up" className="inline-block min-w-[150px] px-6 py-3 mt-10 border border-amber-400 text-white font-semibold text-center rounded-md shadow-lg">
            Coming Soon!
          </div>
        </div>
      </div>

      {/* Revealed content in the center */}
      <div className="relative z-10 flex flex-col items-center">
        <Image
          className="product"
          src="/watch1.png"
          alt="Logo"
          width={430}
          height={430}
        />
      </div>
    </div>
  );
};

export default Herosection;
