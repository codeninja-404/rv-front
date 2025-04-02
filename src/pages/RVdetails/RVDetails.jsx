// import React from "react";
// import { useParams, useNavigate } from "react-router-dom";

// const RVDetails = ({ campsites = [] }) => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const campsite = campsites.find((c) => c.id === parseInt(id)) || {
//     title: "Not Found",
//     description: "Campsite not found",
//     price: "$0 / per night",
//     image: "",
//     amenities: [],
//     rules: [],
//     location: "",
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto bg-white border border-gray-300 shadow-sm">
//         {/* Image Header */}
//         <div className="relative border-b border-gray-300">
//           <img
//             src={campsite.image}
//             alt={campsite.title}
//             className="w-full h-[500px] object-cover"
//           />
//           <div className="absolute bottom-0 left-0 bg-yellow-500 bg-opacity-75 p-4 w-full">
//             <h1 className="text-3xl font-bold text-white">{campsite.title}</h1>
//             <p className="text-white text-sm mt-1">{campsite.location}</p>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="p-6">
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//             {/* Main Info */}
//             <div className="lg:col-span-2">
//               <h2 className="text-xl font-semibold text-gray-800 border-b border-gray-300 pb-2 mb-4">
//                 Campsite Details
//               </h2>
//               <p className="text-gray-600 mb-6">{campsite.description}</p>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 {/* Amenities */}
//                 <div>
//                   <h3 className="text-lg font-medium text-gray-800 mb-2">
//                     Amenities
//                   </h3>
//                   <ul className="list-disc pl-5 text-gray-700">
//                     {campsite.amenities.map((amenity, index) => (
//                       <li key={index}>{amenity}</li>
//                     ))}
//                   </ul>
//                 </div>

//                 {/* Rules */}
//                 <div>
//                   <h3 className="text-lg font-medium text-gray-800 mb-2">
//                     Rules
//                   </h3>
//                   <ul className="list-disc pl-5 text-gray-700">
//                     {campsite.rules.map((rule, index) => (
//                       <li key={index}>{rule}</li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             </div>

//             {/* Booking Card */}
//             <div className="lg:sticky lg:top-8">
//               <div className="bg-gray-100 p-4 border border-gray-300">
//                 <div className="text-center">
//                   <p className="text-2xl font-bold text-yellow-600">
//                     {campsite.price}
//                   </p>
//                   <p className="text-sm text-gray-600">per night</p>
//                 </div>
//                 <div className="mt-4 text-center text-gray-600">
//                   <p>{campsite.location}</p>
//                 </div>
//                 <button
//                   onClick={() => navigate(`/checkout/${campsite.id}`)}
//                   className="mt-4 w-full bg-yellow-500 text-white px-4 py-2 font-medium border border-yellow-700 hover:bg-yellow-600 transition-colors duration-200"
//                 >
//                   Proceed to Checkout
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RVDetails;
import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const RVDetails = ({ campsites = [] }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const campsite = campsites.find((c) => c.id === parseInt(id)) || {
    title: "Not Found",
    description: "Campsite not found",
    price: "$0 / per night",
    image: "",
    amenities: [],
    rules: [],
    location: "",
    proximity: [], // Add default empty proximity array
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto bg-white border border-gray-300 shadow-sm">
        {/* Image Header */}
        <div className="relative border-b border-gray-300">
          <img
            src={campsite.image}
            alt={campsite.title}
            className="w-full h-[500px] object-cover"
          />
          <div className="absolute bottom-0 left-0 bg-yellow-500 bg-opacity-75 p-4 w-full">
            <h1 className="text-3xl font-bold text-white">{campsite.title}</h1>
            <p className="text-white text-sm mt-1">{campsite.location}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Info */}
            <div className="lg:col-span-2">
              <h2 className="text-xl font-semibold text-gray-800 border-b border-gray-300 pb-2 mb-4">
                Campsite Details
              </h2>
              <p className="text-gray-600 mb-6">{campsite.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Amenities */}
                <div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">
                    Amenities
                  </h3>
                  <ul className="list-disc pl-5 text-gray-700">
                    {campsite.amenities.map((amenity, index) => (
                      <li key={index}>{amenity}</li>
                    ))}
                  </ul>
                </div>

                {/* Rules */}
                <div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">
                    Rules
                  </h3>
                  <ul className="list-disc pl-5 text-gray-700">
                    {campsite.rules.map((rule, index) => (
                      <li key={index}>{rule}</li>
                    ))}
                  </ul>
                </div>

                {/* Proximity */}
                <div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">
                    Proximity
                  </h3>
                  <ul className="list-disc pl-5 text-gray-700">
                    {campsite.proximity.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Booking Card */}
            <div className="lg:sticky lg:top-8">
              <div className="bg-gray-100 p-4 border border-gray-300">
                <div className="text-center">
                  <p className="text-2xl font-bold text-yellow-600">
                    {campsite.price}
                  </p>
                  <p className="text-sm text-gray-600">per night</p>
                </div>
                <div className="mt-4 text-center text-gray-600">
                  <p>{campsite.location}</p>
                </div>
                <button
                  onClick={() => navigate(`/checkout/${campsite.id}`)}
                  className="mt-4 w-full bg-yellow-500 text-white px-4 py-2 font-medium border border-yellow-700 hover:bg-yellow-600 transition-colors duration-200"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RVDetails;
