import React from "react";

const Hero = () => {
  return (
    <div className="relative w-full h-[600px] flex">
      {/* Left Green Section with Angled Overlay */}
      <div className="absolute inset-0 z-10">
        <svg
          className="w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 1440 600"
        >
          <polygon points="0,0 600,0 900,600 0,600" fill="#007230" />
        </svg>
      </div>

      {/* Content Container */}
      <div className="relative z-20  w-full flex items-center pl-12 pr-6">
        <div className="text-white ">
          <h1 className="text-6xl font-bold mb-4 leading-tight">
            Relax & Unwind
            <br />
            at A Step Above
            <br />
            RV Park
          </h1>
          <p className="font-normal mb-6">
            Reserve one of our 4 exclusive RV spots with stunning lake views
            today!
          </p>
          <button className="bg-yellow-500  px-6 py-3  hover:bg-yellow-600 transition-colors">
            Check Availability
          </button>
        </div>
      </div>

      {/* Background Image */}
      <div className="absolute right-0 top-0 w-full md:w-3/5 h-full">
        <img
          src="/heroimg.png"
          alt="A Step Above RV Park aerial view"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default Hero;
