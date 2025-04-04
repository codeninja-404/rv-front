// // import { useState, useEffect, useRef } from "react";
// // import { Swiper, SwiperSlide } from "swiper/react";
// // import { Autoplay, Pagination, EffectFade, Navigation } from "swiper/modules";
// // import "swiper/css";
// // import "swiper/css/pagination";
// // import "swiper/css/effect-fade";
// // import "swiper/css/navigation";
// // import { Link } from "react-router-dom";

// // const HeroSlider = () => {
// //   const [activeIndex, setActiveIndex] = useState(0);
// //   const swiperRef = useRef(null);
// //   const [isMounted, setIsMounted] = useState(false);
// //   const [isLoading, setIsLoading] = useState(true);

// //   useEffect(() => {
// //     setIsMounted(true);
// //     // Simulate loading images
// //     const timer = setTimeout(() => {
// //       setIsLoading(false);
// //     }, 1000);
// //     return () => clearTimeout(timer);
// //   }, []);

// //   // Updated slides to use the requested RV Park data
// //   const slides = [
// //     {
// //       title: "Welcome to A Step Above RV Park",
// //       subtitle: "Your Lakeside Retreat in Shell Knob",
// //       text: "Nestled by Table Rock Lake, enjoy premium RV sites with full hookups and stunning views.",
// //       image:
// //         "https://www.exploretheozarksonline.com/activities/parksnature/nationalforests/marktwain/cassville/images/hdr_ShellKnob.jpg",
// //       cta: "Book Your Stay",
// //       ctaLink: "/reservation",
// //       destination: "rv-park",
// //     },
// //     {
// //       title: "Explore Table Rock Lake",
// //       subtitle: "Adventure Awaits at A Step Above",
// //       text: "Fish, boat, or swim just steps from your RV at our Shell Knob oasis.",
// //       image:
// //         "https://www.roverpass.com/system/pictures/images/000/039/272/full/campbell.png?1494324776",
// //       cta: "Discover More",
// //       ctaLink: "/reservation",
// //       destination: "table-rock",
// //     },
// //     {
// //       title: "Relax in Nature's Beauty",
// //       subtitle: "A Step Above RV Park",
// //       text: "Unwind with family-friendly amenities and scenic trails in Shell Knob, MO.",
// //       image:
// //         "https://images.unsplash.com/photo-1515876305430-f06edab8282a?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
// //       cta: "Plan Your Trip",
// //       ctaLink: "/reservation",
// //       destination: "amenities",
// //     },
// //   ];

// //   // Updated destinations to match the RV Park theme
// //   const destinations = [
// //     {
// //       name: "RV PARK OVERVIEW",
// //       image:
// //         "https://www.exploretheozarksonline.com/activities/parksnature/nationalforests/marktwain/cassville/images/hdr_ShellKnob.jpg",
// //       link: "/rv-park",
// //       slideIndex: 0,
// //     },
// //     {
// //       name: "TABLE ROCK LAKE",
// //       image:
// //         "https://www.roverpass.com/system/pictures/images/000/039/272/full/campbell.png?1494324776",
// //       link: "/table-rock",
// //       slideIndex: 1,
// //     },
// //     {
// //       name: "AMENITIES & TRAILS",
// //       image:
// //         "https://images.unsplash.com/photo-1515876305430-f06edab8282a?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
// //       link: "/amenities",
// //       slideIndex: 2,
// //     },
// //   ];

// //   const handleDotClick = (index) => {
// //     if (swiperRef.current && swiperRef.current.swiper) {
// //       swiperRef.current.swiper.slideTo(index);
// //     }
// //   };

// //   const handleDestinationClick = (slideIndex, event) => {
// //     event.preventDefault(); // Prevent default navigation

// //     if (swiperRef.current && swiperRef.current.swiper) {
// //       swiperRef.current.swiper.slideTo(slideIndex);
// //     }
// //   };

// //   const navigateToAllDestinations = (event) => {
// //     event.preventDefault();
// //     console.log("Navigating to all amenities");
// //     // In a real app, you would use router navigation here
// //     // window.location.href = '/amenities';
// //   };

// //   if (!isMounted) {
// //     return null;
// //   }

// //   return (
// //     <div className="relative w-full -mt-18 h-screen overflow-hidden">
// //       {isLoading && (
// //         <div className="absolute inset-0 z-50 flex items-center justify-center bg-gray-900">
// //           <div className="w-12 h-12 border-4 border-t-orange-500 border-gray-200 rounded-full animate-spin"></div>
// //         </div>
// //       )}

// //       <Swiper
// //         ref={swiperRef}
// //         modules={[Autoplay, Pagination, EffectFade, Navigation]}
// //         effect="fade"
// //         fadeEffect={{ crossFade: true }}
// //         autoplay={{ delay: 6000, disableOnInteraction: false }}
// //         onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
// //         pagination={false}
// //         navigation={{
// //           nextEl: ".swiper-button-next",
// //           prevEl: ".swiper-button-prev",
// //         }}
// //         loop={true}
// //         className="w-full h-full"
// //       >
// //         {slides.map((slide, index) => (
// //           <SwiperSlide key={index}>
// //             <div className="relative w-full h-full flex items-center">
// //               {/* Background Image with preloading */}
// //               <div className="absolute inset-0 bg-gray-900 animate-pulse"></div>
// //               <img
// //                 src={slide.image || "/placeholder.svg"}
// //                 alt={slide.title}
// //                 className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
// //                 onLoad={(e) => {
// //                   e.target.classList.remove("opacity-0");
// //                   e.target.classList.add("opacity-100");
// //                 }}
// //                 loading={index === 0 ? "eager" : "lazy"}
// //               />

// //               {/* Overlay with gradient */}
// //               <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent pointer-events-none"></div>

// //               {/* Content Container */}
// //               <div className="relative z-10 container mx-auto px-4">
// //                 <div
// //                   className="max-w-lg opacity-0 animate-fade-in"
// //                   style={{
// //                     animationDelay: "300ms",
// //                     animationFillMode: "forwards",
// //                   }}
// //                 >
// //                   <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white leading-tight tracking-tight">
// //                     {slide.title}
// //                   </h1>
// //                   <p className="text-sm md:text-base lg:text-lg text-white mb-4 max-w-md tracking-wide">
// //                     {slide.subtitle}
// //                   </p>
// //                   <p className="text-base md:text-lg text-white mb-8 max-w-md">
// //                     {slide.text}
// //                   </p>
// //                   <a
// //                     href={slide.ctaLink}
// //                     className="inline-block bg-yellow-500 hover:bg-yellow-600 text-white font-medium px-8 py-3 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-0.5"
// //                     aria-label={slide.cta}
// //                   >
// //                     {slide.cta}
// //                   </a>
// //                 </div>
// //               </div>
// //             </div>
// //           </SwiperSlide>
// //         ))}
// //       </Swiper>

// //       {/* Navigation Arrows */}

// //       {/* Custom Pagination Dots */}
// //       <div className="absolute bottom-32 md:bottom-40 right-6 md:right-12 lg:right-24 z-20 flex">
// //         {slides.map((_, index) => (
// //           <button
// //             key={index}
// //             onClick={() => handleDotClick(index)}
// //             className={`w-2 h-2 mx-1.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 ${
// //               activeIndex === index
// //                 ? "bg-yellow-600 w-8"
// //                 : "bg-white/50 hover:bg-white/70"
// //             }`}
// //             aria-label={`Go to slide ${index + 1}`}
// //             aria-current={activeIndex === index ? "true" : "false"}
// //           />
// //         ))}
// //       </div>

// //       {/* Destinations Thumbnails */}
// //       <div className="absolute bottom-0 left-0 right-0  backdrop-blur-sm z-20 shadow-md">
// //         <div className="container mx-auto py-4">
// //           <div className="flex overflow-x-auto gap-4 px-4 scrollbar-hide pt-2 justify-center">
// //             {destinations.map((destination, index) => (
// //               <div
// //                 key={index}
// //                 className="flex-shrink-0 text-center cursor-pointer group"
// //                 onClick={(e) =>
// //                   handleDestinationClick(destination.slideIndex, e)
// //                 }
// //                 role="button"
// //                 tabIndex={0}
// //                 aria-label={`View ${destination.name}`}
// //                 onKeyDown={(e) => {
// //                   if (e.key === "Enter" || e.key === " ") {
// //                     handleDestinationClick(destination.slideIndex, e);
// //                   }
// //                 }}
// //               >
// //                 <div
// //                   className={`relative overflow-hidden rounded-sm ${
// //                     activeIndex === destination.slideIndex
// //                       ? "ring-2 ring-orange-500"
// //                       : ""
// //                   }`}
// //                 >
// //                   <img
// //                     src={destination.image || "/placeholder.svg"}
// //                     alt={destination.name}
// //                     className="w-48 h-24 object-cover transition-transform duration-500 group-hover:scale-110"
// //                   />
// //                   <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
// //                 </div>
// //                 <p
// //                   className={`text-xs font-medium mt-1 ${
// //                     activeIndex === destination.slideIndex
// //                       ? "text-yellow-500"
// //                       : "text-gray-800"
// //                   } group-hover:text-yellow-500 transition-colors duration-300`}
// //                 >
// //                   {destination.name}
// //                 </p>
// //               </div>
// //             ))}
// //             <div
// //               className="flex-shrink-0 flex items-center justify-center cursor-pointer group"
// //               onClick={navigateToAllDestinations}
// //               role="button"
// //               tabIndex={0}
// //               aria-label="View all amenities"
// //               onKeyDown={(e) => {
// //                 if (e.key === "Enter" || e.key === " ") {
// //                   navigateToAllDestinations(e);
// //                 }
// //               }}
// //             >
// //               <Link
// //                 to="/reservation"
// //                 className="flex justify-center items-center"
// //               >
// //                 {" "}
// //                 <div
// //                   to="/reservation"
// //                   className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full group-hover:bg-orange-100 transition-colors duration-300"
// //                 >
// //                   <svg
// //                     xmlns="http://www.w3.org/2000/svg"
// //                     className="h-5 w-5 text-gray-600 group-hover:text-yellow-500 transition-colors duration-300"
// //                     viewBox="0 0 20 20"
// //                     fill="currentColor"
// //                   >
// //                     <path
// //                       fillRule="evenodd"
// //                       d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
// //                       clipRule="evenodd"
// //                     />
// //                   </svg>
// //                 </div>
// //                 <span className="ml-2 text-xs font-medium text-gray-800 group-hover:text-yellow-500 transition-colors duration-300">
// //                   VIEW ALL
// //                 </span>
// //               </Link>
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Add CSS for animations */}
// //       <style jsx>{`
// //         @keyframes fade-in {
// //           from {
// //             opacity: 0;
// //             transform: translateY(20px);
// //           }
// //           to {
// //             opacity: 1;
// //             transform: translateY(0);
// //           }
// //         }
// //         .animate-fade-in {
// //           animation: fade-in 0.8s ease-out forwards;
// //         }
// //         .scrollbar-hide {
// //           -ms-overflow-style: none;
// //           scrollbar-width: none;
// //         }
// //         .scrollbar-hide::-webkit-scrollbar {
// //           display: none;
// //         }
// //       `}</style>
// //     </div>
// //   );
// // };

// // export default HeroSlider;
// import { useState, useEffect, useRef } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination, EffectFade, Navigation } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/pagination";
// import "swiper/css/effect-fade";
// import "swiper/css/navigation";
// import { Link } from "react-router-dom";
// import { attractionsData, campsiteData } from "../../../data";

// const HeroSlider = ({ campsites }) => {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const swiperRef = useRef(null);
//   const [isMounted, setIsMounted] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     setIsMounted(true);
//     const timer = setTimeout(() => setIsLoading(false), 1000);
//     return () => clearTimeout(timer);
//   }, []);

//   const campsite = campsiteData[0];
//   const slides = [
//     {
//       title: "Welcome to A Step Above RV Park",
//       image: campsite.image,
//       ctaLink: "/rv-park" /* ... */,
//     },
//     {
//       title: "Explore Table Rock Lake",
//       image: attractionsData[0].image,
//       ctaLink: attractionsData[0].path /* ... */,
//     },
//     {
//       title: "Discover Silver Dollar City",
//       image: attractionsData[1].image,
//       ctaLink: attractionsData[1].path /* ... */,
//     },
//   ];
//   const destinations = [
//     {
//       name: "RV PARK OVERVIEW",
//       image: campsite.image,
//       link: "/rv-park",
//       slideIndex: 0,
//     },
//     {
//       name: "TABLE ROCK LAKE",
//       image: attractionsData[0].image,
//       link: attractionsData[0].path,
//       slideIndex: 1,
//     },
//     {
//       name: "SILVER DOLLAR CITY",
//       image: attractionsData[1].image,
//       link: attractionsData[1].path,
//       slideIndex: 2,
//     },
//   ];
//   const handleDotClick = (index) => {
//     if (swiperRef.current && swiperRef.current.swiper) {
//       swiperRef.current.swiper.slideTo(index);
//     }
//   };

//   const handleDestinationClick = (slideIndex, event) => {
//     event.preventDefault();
//     if (swiperRef.current && swiperRef.current.swiper) {
//       swiperRef.current.swiper.slideTo(slideIndex);
//     }
//   };

//   if (!isMounted) return null;

//   return (
//     <div className="relative w-full -mt-18 h-screen overflow-hidden">
//       {isLoading && (
//         <div className="absolute inset-0 z-50 flex items-center justify-center bg-gray-900">
//           <div className="w-12 h-12 border-4 border-t-orange-500 border-gray-200 rounded-full animate-spin"></div>
//         </div>
//       )}

//       <Swiper
//         ref={swiperRef}
//         modules={[Autoplay, Pagination, EffectFade, Navigation]}
//         effect="fade"
//         fadeEffect={{ crossFade: true }}
//         autoplay={{ delay: 6000, disableOnInteraction: false }}
//         onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
//         pagination={false}
//         navigation={{
//           nextEl: ".swiper-button-next",
//           prevEl: ".swiper-button-prev",
//         }}
//         loop={true}
//         className="w-full h-full"
//       >
//         {slides.map((slide, index) => (
//           <SwiperSlide key={index}>
//             <div className="relative w-full h-full flex items-center">
//               <div className="absolute inset-0 bg-gray-900 animate-pulse"></div>
//               <img
//                 src={slide.image || "/placeholder.svg"}
//                 alt={slide.title}
//                 className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
//                 onLoad={(e) => {
//                   e.target.classList.remove("opacity-0");
//                   e.target.classList.add("opacity-100");
//                 }}
//                 loading={index === 0 ? "eager" : "lazy"}
//               />
//               <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent pointer-events-none"></div>
//               <div className="relative z-10 container mx-auto px-4">
//                 <div
//                   className="max-w-lg opacity-0 animate-fade-in"
//                   style={{
//                     animationDelay: "300ms",
//                     animationFillMode: "forwards",
//                   }}
//                 >
//                   <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white leading-tight tracking-tight">
//                     {slide.title}
//                   </h1>
//                   <p className="text-sm md:text-base lg:text-lg text-white mb-4 max-w-md tracking-wide">
//                     {slide.subtitle}
//                   </p>
//                   <p className="text-base md:text-lg text-white mb-8 max-w-md">
//                     {slide.text}
//                   </p>
//                   <Link
//                     to={slide.ctaLink}
//                     className="inline-block bg-yellow-500 hover:bg-yellow-600 text-white font-medium px-8 py-3 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-0.5"
//                     aria-label={slide.cta}
//                   >
//                     {slide.cta}
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>

//       <div className="absolute bottom-32 md:bottom-40 right-6 md:right-12 lg:right-24 z-20 flex">
//         {slides.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => handleDotClick(index)}
//             className={`w-2 h-2 mx-1.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 ${
//               activeIndex === index
//                 ? "bg-yellow-600 w-8"
//                 : "bg-white/50 hover:bg-white/70"
//             }`}
//             aria-label={`Go to slide ${index + 1}`}
//             aria-current={activeIndex === index ? "true" : "false"}
//           />
//         ))}
//       </div>

//       <div className="absolute bottom-0 left-0 right-0 backdrop-blur-sm z-20 shadow-md">
//         <div className="container mx-auto py-4">
//           <div className="flex overflow-x-auto gap-4 px-4 scrollbar-hide pt-2 justify-center">
//             {destinations.map((destination, index) => (
//               <Link
//                 to={destination.link}
//                 key={index}
//                 className="flex-shrink-0 text-center group"
//               >
//                 <div
//                   className={`relative overflow-hidden rounded-sm ${
//                     activeIndex === destination.slideIndex
//                       ? "ring-2 ring-orange-500"
//                       : ""
//                   }`}
//                   onClick={(e) =>
//                     handleDestinationClick(destination.slideIndex, e)
//                   }
//                 >
//                   <img
//                     src={destination.image || "/placeholder.svg"}
//                     alt={destination.name}
//                     className="w-48 h-24 object-cover transition-transform duration-500 group-hover:scale-110"
//                   />
//                   <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
//                 </div>
//                 <p
//                   className={`text-xs font-medium mt-1 ${
//                     activeIndex === destination.slideIndex
//                       ? "text-yellow-500"
//                       : "text-gray-800"
//                   } group-hover:text-yellow-500 transition-colors duration-300`}
//                 >
//                   {destination.name}
//                 </p>
//               </Link>
//             ))}
//             <Link
//               to="/attractions"
//               className="flex-shrink-0 flex items-center justify-center group"
//             >
//               <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full group-hover:bg-orange-100 transition-colors duration-300">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="h-5 w-5 text-gray-600 group-hover:text-yellow-500 transition-colors duration-300"
//                   viewBox="0 0 20 20"
//                   fill="currentColor"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//               </div>
//               <span className="ml-2 text-xs font-medium text-gray-800 group-hover:text-yellow-500 transition-colors duration-300">
//                 VIEW ALL
//               </span>
//             </Link>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes fade-in {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//         .animate-fade-in {
//           animation: fade-in 0.8s ease-out forwards;
//         }
//         .scrollbar-hide {
//           -ms-overflow-style: none;
//           scrollbar-width: none;
//         }
//         .scrollbar-hide::-webkit-scrollbar {
//           display: none;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default HeroSlider;
import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import { Link } from "react-router-dom";
import { campsiteData, attractionsData } from "../../../data";

const HeroSlider = ({ campsites }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsMounted(true);
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const campsite = campsites[0]; // Only A Step Above RV Park from campsiteData

  // Updated slides using centralized data
  const slides = [
    {
      title: "Welcome to A Step Above RV Park",
      subtitle: "Your Lakeside Retreat in Shell Knob",
      text: "Nestled by Table Rock Lake, enjoy premium RV sites with full hookups and stunning views.",
      image: campsite.image,
      cta: "Book Your Stay",
      ctaLink: "/rv-park",
    },
    {
      title: attractionsData[0].name, // Table Rock Lake
      subtitle: "Adventure Near A Step Above",
      text: attractionsData[0].description,
      image: attractionsData[0].image,
      cta: "Learn More",
      ctaLink: attractionsData[0].path,
    },
    {
      title: attractionsData[1].name, // Silver Dollar City
      subtitle: "Fun Near A Step Above RV Park",
      text: attractionsData[1].description,
      image: attractionsData[1].image,
      cta: "Learn More",
      ctaLink: attractionsData[1].path,
    },
  ];

  // Updated destinations using centralized data
  const destinations = [
    {
      name: "RV PARK OVERVIEW",
      image: campsite.image,
      link: "/rv-park",
      slideIndex: 0,
    },
    {
      name: attractionsData[0].name.toUpperCase(), // TABLE ROCK LAKE
      image: attractionsData[0].image,
      link: attractionsData[0].path,
      slideIndex: 1,
    },
    {
      name: attractionsData[1].name.toUpperCase(), // SILVER DOLLAR CITY
      image: attractionsData[1].image,
      link: attractionsData[1].path,
      slideIndex: 2,
    },
  ];

  const handleDotClick = (index) => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideTo(index);
    }
  };

  const handleDestinationClick = (slideIndex, event) => {
    event.preventDefault();
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideTo(slideIndex);
    }
  };

  if (!isMounted) return null;

  return (
    <div className="relative w-full -mt-18 h-screen overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-gray-900">
          <div className="w-12 h-12 border-4 border-t-orange-500 border-gray-200 rounded-full animate-spin"></div>
        </div>
      )}

      <Swiper
        ref={swiperRef}
        modules={[Autoplay, Pagination, EffectFade, Navigation]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        pagination={false}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        loop={true}
        className="w-full h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full flex items-center">
              <div className="absolute inset-0 bg-gray-900 animate-pulse"></div>
              <img
                src={slide.image || "/placeholder.svg"}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
                onLoad={(e) => {
                  e.target.classList.remove("opacity-0");
                  e.target.classList.add("opacity-100");
                }}
                loading={index === 0 ? "eager" : "lazy"}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent pointer-events-none"></div>
              <div className="relative z-10 container mx-auto px-4">
                <div
                  className="max-w-lg opacity-0 animate-fade-in"
                  style={{
                    animationDelay: "300ms",
                    animationFillMode: "forwards",
                  }}
                >
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white leading-tight tracking-tight">
                    {slide.title}
                  </h1>
                  <p className="text-sm md:text-base lg:text-lg text-white mb-4 max-w-md tracking-wide">
                    {slide.subtitle}
                  </p>
                  <p className="text-base md:text-lg text-white mb-8 max-w-md">
                    {slide.text}
                  </p>
                  <Link
                    to={slide.ctaLink}
                    className="inline-block bg-yellow-500 hover:bg-yellow-600 text-white font-medium px-8 py-3 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-0.5"
                    aria-label={slide.cta}
                  >
                    {slide.cta}
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="absolute bottom-32 md:bottom-40 right-6 md:right-12 lg:right-24 z-20 flex">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`w-2 h-2 mx-1.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 ${
              activeIndex === index
                ? "bg-yellow-600 w-8"
                : "bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={activeIndex === index ? "true" : "false"}
          />
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 backdrop-blur-sm z-20 shadow-md">
        <div className="container mx-auto py-4">
          <div className="flex overflow-x-auto gap-4 px-4 scrollbar-hide pt-2 justify-center">
            {destinations.map((destination, index) => (
              <Link
                to={destination.link}
                key={index}
                className="flex-shrink-0 text-center group"
              >
                <div
                  className={`relative overflow-hidden rounded-sm ${
                    activeIndex === destination.slideIndex
                      ? "ring-2 ring-orange-500"
                      : ""
                  }`}
                  onClick={(e) =>
                    handleDestinationClick(destination.slideIndex, e)
                  }
                >
                  <img
                    src={destination.image || "/placeholder.svg"}
                    alt={destination.name}
                    className="w-48 h-24 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                </div>
                <p
                  className={`text-xs font-medium mt-1 ${
                    activeIndex === destination.slideIndex
                      ? "text-yellow-500"
                      : "text-gray-800"
                  } group-hover:text-yellow-500 transition-colors duration-300`}
                >
                  {destination.name}
                </p>
              </Link>
            ))}
            <Link
              to="/attractions"
              className="flex-shrink-0 flex items-center justify-center group"
            >
              <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full group-hover:bg-orange-100 transition-colors duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-600 group-hover:text-yellow-500 transition-colors duration-300"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span className="ml-2 text-xs font-medium text-gray-800 group-hover:text-yellow-500 transition-colors duration-300">
                VIEW ALL
              </span>
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default HeroSlider;
