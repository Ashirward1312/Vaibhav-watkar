import React from "react";
import img0 from "../Images/download.png";
import img1 from "../Images/download (1).png";
import img2 from "../Images/download (2).png";
import img3 from "../Images/download (3).png";
import img4 from "../Images/download (4).png";
import img5 from "../Images/download (5).png";
import img6 from "../Images/download (6).png";
import img7 from "../Images/download (7).png";
import img8 from "../Images/download (8).png";

const images = [
  img0, img1, img2, img3, img4, img5, img6, img7, img8,
];

function Experties() {
  return (
    <section className="relative min-h-screen bg-[#0b0b12] text-white flex flex-col items-center justify-center py-24 px-6 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute -top-40 -right-40 h-[450px] w-[450px] rounded-full bg-purple-600/30 blur-[150px]" />
      <div className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-pink-600/30 blur-[150px]" />

      {/* Subtle Graph Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg viewBox="0 0 500 200" className="w-full h-full">
          <polyline
            fill="none"
            stroke="#a855f7"
            strokeWidth="2"
            points="0,180 100,140 200,160 300,90 400,110 500,40"
          />
        </svg>
      </div>

      {/* Single Heading */}
      <div className="relative z-10 w-full max-w-6xl mx-auto text-center mb-20">
        <h1 className="font-extrabold leading-tight">
          <span className="block text-[clamp(2rem,4.5vw,3.5rem)] bg-gradient-to-r from-white via-purple-200 to-purple-500 bg-clip-text text-transparent">
            Expertise That Drives Predictable Growth
          </span>
        </h1>
      </div>

      {/* Marquee Section */}
      <div className="relative z-10 w-full overflow-hidden py-10">

        <style>
          {`
            @keyframes marqueeScroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }

            .marquee-track {
              display: flex;
              width: max-content;
              animation: marqueeScroll 28s linear infinite;
            }

            .marquee-track:hover {
              animation-play-state: paused;
            }
          `}
        </style>

        {/* Fade Edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0b0b12] to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0b0b12] to-transparent z-20 pointer-events-none" />

        {/* Logos */}
        <div className="marquee-track gap-10 items-center">
          {[...images, ...images].map((img, index) => (
            <div
              key={index}
              className="flex-shrink-0 flex items-center justify-center w-40 md:w-48 h-20 md:h-24 bg-white/5 rounded-2xl border border-white/10 hover:border-purple-500/40 hover:bg-white/10 hover:scale-105 transition-all duration-300 shadow-lg shadow-black/40 backdrop-blur-sm"
            >
              <img
                src={img}
                alt={`Brand ${index}`}
                className="max-w-full max-h-full object-contain p-4 opacity-70 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}

export default Experties;