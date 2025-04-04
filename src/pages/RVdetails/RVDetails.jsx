import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const RVDetails = ({ campsites }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const campsite = campsites.find((c) => c.id === parseInt(id)) || campsites[0]; // Fallback to first campsite if ID not found

  return (
    <div className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <img
            src={campsite.image}
            alt={campsite.title}
            className="w-full h-96 object-cover rounded-lg shadow-md"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 mb-6">
          {campsite.title}
        </h1>
        <p className="text-gray-600 mb-6 text-lg">{campsite.description}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Amenities
            </h2>
            <ul className="list-disc list-inside text-gray-600">
              {campsite.amenities.map((amenity, index) => (
                <li key={index}>{amenity}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Rules</h2>
            <ul className="list-disc list-inside text-gray-600">
              {campsite.rules.map((rule, index) => (
                <li key={index}>{rule}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="text-gray-500 mb-8">
          <span className="font-medium">Price:</span> {campsite.price}
        </p>
        <button
          onClick={() => navigate(`/checkout/${campsite.id}`)}
          className="bg-yellow-500 text-white px-6 py-3  hover:bg-yellow-600 transition-colors duration-200"
        >
          Book Now
        </button>
      </div>
    </div>
  );
};

export default RVDetails;
