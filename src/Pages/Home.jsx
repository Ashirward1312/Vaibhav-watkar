import { useEffect, useState } from "react";

function Home() {
  const text = "Performance Marketing Strategist";

  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[index]);
        setIndex(index + 1);
      }, 55);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  return (
    <section className="relative min-h-screen bg-[#0b0b12] text-white flex items-center justify-center px-6 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 h-[450px] w-[450px] rounded-full bg-purple-600/30 blur-[150px]" />
      <div className="absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-pink-600/30 blur-[150px]" />

      {/* Visible Background Graph */}
      <div className="absolute inset-0 opacity-30">
        <svg viewBox="0 0 500 200" className="w-full h-full">
          <polyline
            fill="none"
            stroke="#a855f7"
            strokeWidth="4"
            points="0,150 80,120 150,140 220,80 300,100 380,60 500,20"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">

        <p className="text-purple-400 tracking-widest uppercase text-xs md:text-sm mb-6">
          Hey, I'm Vaibhav Watkar
        </p>

        <h1 className="font-extrabold leading-tight mb-6">
          <span className="block text-[clamp(2rem,4.5vw,3.5rem)] bg-gradient-to-r from-white via-purple-200 to-purple-500 bg-clip-text text-transparent">
            {displayText}
          </span>
          <span className="text-purple-500 animate-pulse">|</span>
        </h1>

        <h2 className="text-lg md:text-2xl font-semibold text-gray-200 mb-6">
          Turning <span className="text-purple-400">Ad Spend</span> into{" "}
          <span className="text-purple-400">Predictable Revenue</span>
        </h2>

        <p className="max-w-2xl mx-auto text-sm md:text-base text-gray-400 leading-7 mb-12">
          I help ambitious{" "}
          <span className="text-purple-400 font-medium">B2B</span>,{" "}
          <span className="text-purple-400 font-medium">B2C</span> &{" "}
          <span className="text-purple-400 font-medium">D2C</span> brands scale
          profitably using{" "}
          <span className="text-purple-400 font-medium">Meta Ads</span>,{" "}
          <span className="text-purple-400 font-medium">Google Ads</span>,{" "}
          <span className="text-purple-400 font-medium">SEO</span>,{" "}
          <span className="text-purple-400 font-medium">AEO</span> &{" "}
          <span className="text-purple-400 font-medium">GEO</span> strategies.
        </p>

        <div className="flex flex-wrap justify-center gap-5">
          <button className="px-7 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 font-semibold text-white hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-600/20">
            View Case Studies
          </button>

          <button className="px-7 py-3 rounded-xl border border-white/20 font-semibold text-white hover:bg-white/10 transition-all duration-300">
            Book Strategy Call
          </button>
        </div>

      </div>
    </section>
  );
}

export default Home;