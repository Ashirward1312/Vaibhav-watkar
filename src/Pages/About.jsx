import React from "react";
import profileImg from "../Images/vaibhav.jpeg";

function About() {
  return (
    <section className="relative py-28 bg-[#f9f7ff] text-gray-800 px-6 overflow-hidden">

      {/* Soft Gradient Glow */}
      <div className="absolute -top-40 -left-40 h-[450px] w-[450px] rounded-full bg-purple-300/30 blur-[140px]" />
      <div className="absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-pink-300/30 blur-[140px]" />

      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">

        {/* LEFT CONTENT */}
        <div>

          <p className="text-purple-600 tracking-widest uppercase text-xs md:text-sm mb-4">
            About Vaibhav
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight mb-8">
            Transforming Marketing Spend into{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Scalable & Predictable Revenue
            </span>
          </h2>

          <p className="text-gray-600 leading-7 mb-6">
            I am a <span className="font-semibold text-purple-600">
              Performance Marketing Strategist
            </span>{" "}
            with over <span className="font-semibold">5+ years of experience</span> 
            in building growth-focused digital systems that drive measurable 
            and sustainable business results.
          </p>

          <p className="text-gray-600 leading-7 mb-6">
            My expertise spans across{" "}
            <span className="text-purple-600 font-medium">
              Meta Ads, Google Ads, Funnel Marketing, SEO, AEO, GEO,
              and Social Media Marketing
            </span>, where I design data-driven strategies that attract the 
            right audience, improve conversions, and maximize return on ad spend.
          </p>

          <p className="text-gray-600 leading-7 mb-10">
            I’ve successfully partnered with multiple{" "}
            <span className="text-purple-600 font-medium">
              B2B, B2C, and D2C brands
            </span>{" "}
            — including schools, colleges, hospitals, and institutions — 
            helping them scale customer acquisition, optimize conversion 
            journeys, and dominate competitive markets.
          </p>

          <button className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-500/20">
            Download Resume
          </button>

        </div>

        {/* RIGHT IMAGE SECTION */}
        <div className="relative flex justify-center">

          {/* Decorative Gradient Border */}
          <div className="absolute h-[430px] w-[350px] rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 blur-xl opacity-20"></div>

          {/* Image Card */}
          <div className="relative h-[420px] w-[340px] rounded-3xl overflow-hidden shadow-2xl border border-purple-100 bg-white">
            <img
              src={profileImg}
              alt="Vaibhav Watkar"
              className="h-full w-full object-cover hover:scale-105 transition-all duration-500"
            />
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;