import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { campsiteData } from "../../data";

const RVDetails = ({ campsites }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const campsite = campsites.find((c) => c.id === parseInt(id)) || campsites[0];

  return (
    <div className="py-16 px-4 bg-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* Header Image and Title */}
        <div className="mb-12 border-2 border-gray-300 shadow-lg">
          <img
            src={campsite.image}
            alt={campsite.title}
            className="w-full h-[500px] object-cover"
          />
          <div className="p-6 bg-white border-t-2 border-yellow-500">
            <h1 className="text-5xl font-serif font-bold text-gray-900 mb-4">
              {campsite.title}
            </h1>
            <p className="text-gray-700 text-lg">{campsite.description}</p>
          </div>
        </div>

        {/* Details Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Left Column: Amenities and Rules */}
          <div className="bg-white p-6 border-2 border-gray-300 shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-yellow-500 pb-2">
              Amenities & Rules
            </h2>
            <div className="grid grid-cols-1 gap-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Amenities
                </h3>
                <ul className="list-none text-gray-700 space-y-1">
                  {campsite.amenities.map((amenity, index) => (
                    <li key={index} className="flex items-center">
                      <span className="w-2 h-2 bg-yellow-500 mr-2 inline-block"></span>
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Rules
                </h3>
                <ul className="list-none text-gray-700 space-y-1">
                  {campsite.rules.map((rule, index) => (
                    <li key={index} className="flex items-center">
                      <span className="w-2 h-2 bg-yellow-500 mr-2 inline-block"></span>
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Location Info */}
          <div className="bg-white p-6 border-2 border-gray-300 shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-yellow-500 pb-2">
              Location Details
            </h2>
            <p className="text-gray-700 mb-3">
              <span className="font-medium text-gray-900">Price:</span>{" "}
              {campsite.price}
            </p>
            <p className="text-gray-700 mb-3">
              <span className="font-medium text-gray-900">Coordinates:</span>{" "}
              Lat {campsite.coordinates.lat.toFixed(4)}, Lng{" "}
              {campsite.coordinates.lng.toFixed(4)}
            </p>
            <a
              href={`https://www.google.com/maps?q=${campsite.coordinates.lat},${campsite.coordinates.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-500 font-medium hover:underline mb-4 block"
            >
              View on Map
            </a>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Proximity to Attractions
            </h3>
            <ul className="list-none text-gray-700 space-y-2">
              {campsite.proximity.map((point, index) => (
                <li key={index} className="flex justify-between">
                  <span>{point.name}</span>
                  <span className="text-gray-600">({point.distance})</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-white p-6 border-2 border-gray-300 shadow-md mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-yellow-500 pb-2">
            Why Stay Here?
          </h2>
          <p className="text-gray-700 mb-3">
            Enjoy a perfect blend of comfort and adventure at {campsite.title}.
            With easy access to nearby attractions and top-notch amenities, your
            RV getaway starts here.
          </p>
          <p className="text-gray-600">
            <span className="font-medium text-gray-900">Pro Tip:</span> Book
            early to secure your spot during peak seasons!
          </p>
        </div>

        {/* Book Now Button */}
        <div className="text-center">
          <button
            onClick={() => navigate(`/checkout/${campsite.id}`)}
            className="bg-yellow-500 text-white px-8 py-3 font-medium hover:bg-yellow-600 transition-colors duration-200 border-2 border-yellow-500"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default RVDetails;
