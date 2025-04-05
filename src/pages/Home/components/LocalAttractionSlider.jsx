// import { useState, useEffect, useRef } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination, Autoplay } from "swiper/modules";
// import { register } from "swiper/element/bundle";

// // Import Swiper styles
// import "swiper/css";
// import "swiper/css/pagination";

// register();

// const LocalAttractionSlider = () => {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const swiperRef = useRef(null);
//   const [isMounted, setIsMounted] = useState(false);

//   useEffect(() => {
//     setIsMounted(true);
//   }, []);

//   const attractions = [
//     {
//       id: 1,
//       name: "Crystal Lake",
//       description:
//         "A serene lake surrounded by towering pines, perfect for kayaking and fishing.",
//       image:
//         "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
//       location: "Northern Trails",
//     },
//     {
//       id: 2,
//       name: "Pinewood Falls",
//       description: "Majestic waterfalls cascading through lush forest trails.",
//       image:
//         "https://images.unsplash.com/photo-1579785627790-59a81c99aab7?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//       location: "Western Ridge",
//     },
//     {
//       id: 3,
//       name: "Stargazer Peak",
//       description:
//         "Breathtaking mountain views and perfect night sky observation spot.",
//       image:
//         "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
//       location: "Eastern Summit",
//     },
//     {
//       id: 4,
//       name: "Hidden Cove Beach",
//       description: "Secluded sandy shores with crystal-clear waters.",
//       image:
//         "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
//       location: "Southern Coast",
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
//     <div className="bg-gradient-to-b from-gray-50 to-gray-100 py-16 px-4">
//       <div className="max-w-7xl mx-auto">
//         <h1 className="text-4xl font-serif font-bold text-center mb-12 text-gray-800 tracking-tight">
//           Explore Local Wonders
//         </h1>

//         <Swiper
//           ref={swiperRef}
//           modules={[Pagination, Autoplay]}
//           spaceBetween={30}
//           slidesPerView={1}
//           breakpoints={{
//             640: { slidesPerView: 2 },
//             1024: { slidesPerView: 3 },
//           }}
//           autoplay={{ delay: 5000, disableOnInteraction: false }}
//           onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
//           pagination={false}
//           className="attraction-swiper"
//         >
//           {attractions.map((attraction) => (
//             <SwiperSlide key={attraction.id}>
//               <div className="relative group overflow-hidden shadow-lg m-2 transform transition-all duration-300 hover:scale-105">
//                 <img
//                   src={attraction.image}
//                   alt={attraction.name}
//                   className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
//                 <div className="absolute bottom-0 p-6 text-white">
//                   <h3 className="text-2xl font-bold mb-2 drop-shadow-lg">
//                     {attraction.name}
//                   </h3>
//                   <p className="text-sm opacity-90 mb-2">
//                     {attraction.description}
//                   </p>
//                   <p className="text-xs font-medium text-green-300">
//                     {attraction.location}
//                   </p>
//                 </div>
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>

//         <div className="flex justify-center mt-8">
//           {attractions.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => handleDotClick(index)}
//               className={`h-2 mx-2 rounded-full transition-all duration-300 ${
//                 activeIndex === index
//                   ? "bg-green-600 w-8 shadow-md"
//                   : "bg-gray-300 w-2 hover:bg-gray-400"
//               }`}
//               aria-label={`Go to attraction ${index + 1}`}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LocalAttractionSlider;
import { Spin } from "antd";
import { useEffect, useRef, useState } from "react";
import "swiper/css";
import "swiper/css/pagination";
import { register } from "swiper/element/bundle";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useGetLocalWondersQuery } from "../../../services/api/pages/localWonderSlice";

register();

const LocalAttractionSlider = () => {
  const { data: localWonders, isLoading } = useGetLocalWondersQuery();

  const localWondersData = localWonders?.payload;
  console.log(localWondersData);

  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleDotClick = (index) => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideTo(index);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[40vh]">
        <Spin />
      </div>
    );
  }

  if (!isMounted) {
    return null;
  }

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-serif font-bold text-center mb-12 text-gray-800 tracking-tight">
          Explore Local Wonders
        </h1>

        <Swiper
          ref={swiperRef}
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          pagination={false}
          className="attraction-swiper"
        >
          {localWondersData?.map((attraction, index) => (
            <SwiperSlide key={index}>
              <div className="relative group overflow-hidden shadow-lg m-2 transform transition-all duration-300 hover:scale-105">
                <img
                  src={attraction?.image}
                  alt={attraction?.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                <div className="absolute bottom-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2 drop-shadow-lg">
                    {attraction?.title}
                  </h3>
                  <p className="text-sm opacity-90 mb-2">
                    {attraction?.description}
                  </p>
                  <p className="text-xs font-medium text-green-300">
                    {attraction?.type}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="flex justify-center mt-8">
          {localWondersData?.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`h-2 mx-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "bg-green-600 w-8 shadow-md"
                  : "bg-gray-300 w-2 hover:bg-gray-400"
              }`}
              aria-label={`Go to attraction ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LocalAttractionSlider;
