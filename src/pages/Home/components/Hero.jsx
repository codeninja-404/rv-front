// import React, { useState, useEffect, useRef } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination, EffectFade } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/pagination";
// import "swiper/css/effect-fade";

// const HeroSlider = () => {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const swiperRef = useRef(null);
//   const [isMounted, setIsMounted] = useState(false);

//   useEffect(() => {
//     setIsMounted(true);
//   }, []);

//   const slides = [
//     {
//       title: "Premium Lakefront Camping",
//       subtitle: "A Step Above RV Resort",
//       text: "Experience luxury RV living with serene waterfront views.",
//       image: "https://koa.com/content/images/home/no-plans.jpg?preset=hero-sm",
//       cta: "Reserve Your Spot",
//     },
//     {
//       title: "Unforgettable Outdoor Retreat",
//       subtitle: "Elevate Your Getaway",
//       text: "Enjoy modern amenities amidst nature’s finest landscapes.",
//       image: "https://koa.com/content/images/home/hot-deals.jpg?preset=hero-sm",
//       cta: "Plan Your Stay",
//     },
//     {
//       title: "Ultimate RV Adventure",
//       subtitle: "Where Comfort Meets Nature",
//       text: "Full-service hookups and breathtaking scenery await.",
//       image:
//         "https://images.unsplash.com/photo-1508873696983-2dfd5898f08b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
//       cta: "Book Today",
//     },
//   ];

//   const handleDotClick = (index) => {
//     if (swiperRef.current && swiperRef.current.swiper) {
//       swiperRef.current.swiper.slideTo(index);
//     }
//   };

//   if (!isMounted) {
//     return null;
//   }

//   return (
//     <div className="relative w-full h-[700px] overflow-hidden bg-gray-900">
//       <Swiper
//         ref={swiperRef}
//         modules={[Autoplay, Pagination, EffectFade]}
//         effect="fade"
//         fadeEffect={{ crossFade: true }}
//         autoplay={{ delay: 5000, disableOnInteraction: false }}
//         onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
//         pagination={false}
//         className="w-full h-full"
//       >
//         {slides.map((slide, index) => (
//           <SwiperSlide key={index}>
//             <div className="relative w-full h-full flex items-center justify-start">
//               {/* Background Image */}
//               <img
//                 src={slide.image}
//                 alt={`${slide.title} - ${slide.subtitle}`}
//                 className="absolute inset-0 w-full h-full object-cover opacity-70 transition-opacity duration-1000 ease-in-out"
//               />

//               {/* Content Container */}
//               <div className="relative z-10 text-left text-white pl-8 md:pl-16 lg:pl-24 max-w-lg md:max-w-xl">
//                 <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4 tracking-tight text-white drop-shadow-lg animate-fade-in-up">
//                   {slide.title}
//                 </h1>
//                 <h2 className="text-2xl md:text-4xl lg:text-5xl font-medium text-[#007230] mb-6 drop-shadow-lg animate-fade-in-up animation-delay-200">
//                   {slide.subtitle}
//                 </h2>
//                 <p className="text-lg md:text-xl lg:text-2xl font-light mb-8 leading-relaxed text-gray-200 drop-shadow-md animate-fade-in-up animation-delay-400">
//                   {slide.text}
//                 </p>
//                 <button className="bg-yellow-500 text-base md:text-lg font-semibold px-8 md:px-10 py-3 md:py-4  hover:bg-yellow-600 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 animate-fade-in-up animation-delay-600">
//                   {slide.cta}
//                 </button>
//               </div>

//               {/* Overlay */}
//               <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent pointer-events-none"></div>
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>

//       {/* Custom Pagination Dots */}
//       <div className="absolute bottom-8 left-0 right-0 flex justify-center z-20">
//         {slides.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => handleDotClick(index)}
//             className={`w-3 h-3 mx-2 rounded-full transition-all duration-500 ${
//               activeIndex === index
//                 ? "bg-green-600 w-10 shadow-lg scale-110"
//                 : "bg-gray-500 hover:bg-gray-400"
//             }`}
//             aria-label={`Slide ${index + 1}`}
//           />
//         ))}
//       </div>

//     </div>
//   );
// };

// export default HeroSlider;

import React, { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const HeroSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const slides = [
    {
      title: "Welcome to A Step Above RV Park",
      subtitle: "Your Lakeside Retreat in Shell Knob",
      text: "Nestled by Table Rock Lake, enjoy premium RV sites with full hookups and stunning views.",
      image:
        "https://www.exploretheozarksonline.com/activities/parksnature/nationalforests/marktwain/cassville/images/hdr_ShellKnob.jpg",
      cta: "Book Your Stay",
    },
    {
      title: "Explore Table Rock Lake",
      subtitle: "Adventure Awaits at A Step Above",
      text: "Fish, boat, or swim just steps from your RV at our Shell Knob oasis.",
      image:
        "https://www.roverpass.com/system/pictures/images/000/039/272/full/campbell.png?1494324776",
      cta: "Discover More",
    },
    {
      title: "Relax in Nature’s Beauty",
      subtitle: "A Step Above RV Park",
      text: "Unwind with family-friendly amenities and scenic trails in Shell Knob, MO.",
      image:
        "https://images.unsplash.com/photo-1515876305430-f06edab8282a?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      cta: "Plan Your Trip",
    },
  ];

  const handleDotClick = (index) => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideTo(index);
    }
  };

  if (!isMounted) {
    return null;
  }

  return (
    <div className="relative w-full h-screen -mt-18 overflow-hidden bg-gray-800">
      <Swiper
        ref={swiperRef}
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        pagination={false}
        className="w-full h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Background Image */}
              <img
                src={slide.image}
                alt={`${slide.title} - ${slide.subtitle}`}
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50 pointer-events-none"></div>

              {/* Content Container with Glassmorphic Effect */}
              <div className="relative z-10 text-center text-white bg-white/10 backdrop-blur-lg p-8 md:p-12 max-w-2xl mx-4  border border-white/20 shadow-2xl">
                <h1 className="text-3xl md:text-5xl font-sans font-bold mb-3 text-white tracking-wide">
                  {slide.title}
                </h1>
                <h2 className="text-xl md:text-3xl font-sans font-medium text-yellow-300 mb-4">
                  {slide.subtitle}
                </h2>
                <p className="text-base md:text-lg font-sans font-light text-gray-200 mb-6 leading-relaxed">
                  {slide.text}
                </p>
                <button className="bg-yellow-500 text-white text-sm md:text-base font-medium px-6 md:px-8 py-2 md:py-3  hover:bg-yellow-600 transition-colors duration-300 shadow-md hover:shadow-lg">
                  {slide.cta}
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Pagination Dots */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`w-2 h-2 mx-2 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? "bg-yellow-400 w-8 shadow-sm"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
