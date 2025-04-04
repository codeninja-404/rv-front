import React from "react";
import { useNavigate } from "react-router-dom";
import { campsiteData } from "../../../data";

const RVOptions = ({ campsites }) => {
  const navigate = useNavigate();
  const campsite = campsites[0]; // Only A Step Above RV Park

  return (
    <div className="py-12 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-serif font-bold text-center mb-10 text-gray-800">
          Reserve Your Spot at {campsite.title}
        </h2>
        <div className="">
          <div className="bg-white shadow-md flex flex-col transform transition-transform duration-300 ">
            <div className="w-full h-96">
              <img
                src={campsite.image}
                alt={campsite.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="text-lg font-semibold mb-2 text-gray-800">
                {campsite.title}
              </h3>
              <p className="text-sm text-gray-600 mb-2 flex-grow">
                {campsite.description}
              </p>
              <div className="text-sm text-gray-600 mb-4">
                <span className="font-medium">Key Amenities:</span>
                <ul className="list-disc list-inside">
                  {campsite.amenities.slice(0, 3).map((amenity, index) => (
                    <li key={index}>{amenity}</li>
                  ))}
                </ul>
              </div>
              <div className="text-sm text-gray-600 mb-4">
                <span className="font-medium">Key Rules:</span>
                <ul className="list-disc list-inside">
                  {campsite.rules.slice(0, 3).map((rule, index) => (
                    <li key={index}>{rule}</li>
                  ))}
                </ul>
              </div>
              <div className="text-sm text-gray-500 mb-4">
                <span className="font-medium">Nearby:</span>
                <ul className="list-disc list-inside">
                  {campsite.proximity.slice(0, 3).map((point, index) => (
                    <li key={index}>
                      {point.name} ({point.distance})
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-green-600 font-medium">
                  {campsite.price}
                </span>
                <button
                  onClick={() => navigate(`/details/${campsite.id}`)}
                  className="bg-yellow-500 text-white px-4 py-2 hover:bg-yellow-600"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RVOptions;
