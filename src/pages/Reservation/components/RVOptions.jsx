// import React from "react";

// const RVOptions = () => {
//   const options = [
//     {
//       title: "Serene Lakefront Escape",
//       description:
//         "Wake up to breathtaking lake views and enjoy peaceful mornings surrounded by nature.",
//       price: "$55 / per night",
//       image:
//         "https://images.unsplash.com/photo-1525811902-f2342640856e?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//     },
//     {
//       title: "Woodland Retreat",
//       description:
//         "Nestled in a lush forest, this campsite offers the perfect balance of seclusion and adventure.",
//       price: "$60 / per night",
//       image:
//         "https://images.unsplash.com/photo-1526779259212-939e64788e3c?auto=format&fit=crop&w=800&q=80",
//     },
//     {
//       title: "Riverside Bliss",
//       description:
//         "Set up camp along the gentle river and unwind to the soothing sounds of flowing water.",
//       price: "$50 / per night",
//       image:
//         "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=800&q=80",
//     },
//     {
//       title: "Mountain View Hideaway",
//       description:
//         "Enjoy panoramic mountain views and crisp fresh air, perfect for nature lovers.",
//       price: "$65 / per night",
//       image:
//         "https://images.unsplash.com/photo-1628463560285-9defe937c970?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//     },
//   ];

//   return (
//     <div className="py-12 px-4 bg-white">
//       <div className="max-w-7xl mx-auto">
//         {/* Heading */}
//         <h2 className="text-4xl font-serif font-bold text-center mb-10 text-gray-800">
//           Explore the Best RV Campsites
//         </h2>

//         {/* Grid Layout */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {options.map((option, index) => (
//             <div
//               key={index}
//               className="bg-white shadow-md flex flex-col transform transition-transform duration-300 hover:scale-105 hover:shadow-lg"
//             >
//               <div className="w-full h-48">
//                 <img
//                   src={option.image}
//                   alt={option.title}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <div className="p-4 flex flex-col flex-grow">
//                 <h3 className="text-lg font-semibold mb-2 text-gray-800">
//                   {option.title}
//                 </h3>
//                 <p className="text-sm text-gray-600 mb-4 flex-grow">
//                   {option.description}
//                 </p>
//                 <div className="flex justify-between items-center">
//                   <span className="text-green-600 font-medium">
//                     {option.price}
//                   </span>
//                   <button className="bg-yellow-500 text-white px-4 py-2 hover:bg-yellow-600">
//                     Book Now
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RVOptions;

import React from "react";
import { useNavigate } from "react-router-dom";

const RVOptions = ({ campsites = [] }) => {
  const navigate = useNavigate();
  console.log(campsites);

  // If campsites is undefined or empty, show a fallback
  if (!campsites || campsites.length === 0) {
    return (
      <div className="py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-center mb-10 text-gray-800">
            Explore the Best RV Campsites
          </h2>
          <p className="text-center text-gray-600">
            No campsites available at the moment.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-serif font-bold text-center mb-10 text-gray-800">
          Explore the Best RV Campsites
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {campsites.map((option) => (
            <div
              key={option.id}
              className="bg-white shadow-md flex flex-col transform transition-transform duration-300 hover:scale-105 hover:shadow-lg"
            >
              <div className="w-full h-48">
                <img
                  src={option.image}
                  alt={option.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold mb-2 text-gray-800">
                  {option.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4 flex-grow">
                  {option.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 font-medium">
                    {option.price}
                  </span>
                  <button
                    onClick={() => navigate(`/details/${option.id}`)}
                    className="bg-yellow-500 text-white px-4 py-2 hover:bg-yellow-600"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RVOptions;
