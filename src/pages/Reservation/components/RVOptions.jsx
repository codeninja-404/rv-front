// import React from "react";
// import { useNavigate } from "react-router-dom";

// const RVOptions = ({ campsites = [] }) => {
//   const navigate = useNavigate();
//   console.log(campsites);

//   // If campsites is undefined or empty, show a fallback
//   if (!campsites || campsites.length === 0) {
//     return (
//       <div className="py-12 px-4 bg-white">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-4xl font-serif font-bold text-center mb-10 text-gray-800">
//             Explore the Best RV Campsites
//           </h2>
//           <p className="text-center text-gray-600">
//             No campsites available at the moment.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="py-12 px-4 bg-white">
//       <div className="max-w-7xl mx-auto">
//         <h2 className="text-4xl font-serif font-bold text-center mb-10 text-gray-800">
//           Explore the Best RV Campsites
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {campsites.map((option) => (
//             <div
//               key={option.id}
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
//                   <button
//                     onClick={() => navigate(`/details/${option.id}`)}
//                     className="bg-yellow-500 text-white px-4 py-2 hover:bg-yellow-600"
//                   >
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
                <p className="text-sm text-gray-600 mb-2 flex-grow">
                  {option.description}
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  {option.proximity?.length > 0
                    ? option.proximity[0] // Show the first proximity item as a teaser
                    : "Explore nearby attractions"}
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
