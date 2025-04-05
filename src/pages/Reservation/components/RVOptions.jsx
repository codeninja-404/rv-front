import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { campsiteData, attractionsData } from "../../../data";

const RVOptions = ({ campsites }) => {
  const navigate = useNavigate();
  const campsite = campsites[0]; // Only A Step Above RV Park
  const attractions = attractionsData.slice(0, 4); // Limit to 4 attractions

  return (
    <div className="py-16 px-4 bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-serif font-bold text-center mb-12 text-gray-900 border-b-4 border-yellow-500 pb-4">
          Plan Your Stay at {campsite.title}
        </h2>

        {/* RV Campsite Section */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row bg-white shadow-lg border-2 border-gray-300">
            <div className="w-full md:w-1/2">
              <img
                src={campsite.image}
                alt={campsite.title}
                className="w-full h-80 object-cover"
              />
            </div>
            <div className="w-full md:w-1/2 p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-yellow-500 pb-2">
                  {campsite.title}
                </h3>
                <p className="text-gray-700 mb-4">{campsite.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <span className="font-medium text-gray-900">
                      Amenities:
                    </span>
                    <ul className="list-disc list-inside text-gray-600">
                      {campsite.amenities.slice(0, 3).map((amenity, index) => (
                        <li key={index}>{amenity}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Rules:</span>
                    <ul className="list-disc list-inside text-gray-600">
                      {campsite.rules.slice(0, 3).map((rule, index) => (
                        <li key={index}>{rule}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  <span className="font-medium text-gray-900">Nearby:</span>{" "}
                  {campsite.proximity
                    .slice(0, 2)
                    .map((p) => p.name)
                    .join(", ")}
                </p>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xl font-semibold text-gray-900">
                  {campsite.price}
                </span>
                <button
                  onClick={() => navigate(`/details/${campsite.id}`)}
                  className="bg-yellow-500 text-white px-6 py-2 font-medium hover:bg-yellow-600 transition-colors duration-200 border-2 border-yellow-500"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Local Attractions Section */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 mb-10 text-center border-b-4 border-yellow-500 pb-3">
            Nearby Attractions
          </h3>
          {attractions.map((attraction, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center gap-6 mb-12 ${
                index % 2 === 0 ? "" : "md:flex-row-reverse"
              }`}
            >
              <div className="w-full md:w-1/2">
                <img
                  src={attraction.image}
                  alt={attraction.name}
                  className="w-full h-72 object-cover border-2 border-gray-300 shadow-md"
                />
              </div>
              <div className="w-full md:w-1/2 p-6 bg-white border-2 border-gray-300 shadow-lg">
                <h4 className="text-2xl font-bold text-gray-900 mb-3 border-b-2 border-yellow-500 pb-2">
                  {attraction.name}
                </h4>
                <p className="text-gray-700 mb-3">{attraction.description}</p>
                <p className="text-gray-600 mb-4">
                  <span className="font-medium text-gray-900">Distance:</span>{" "}
                  {attraction.proximity}
                </p>
                <Link
                  to={attraction.path}
                  className="inline-block bg-yellow-500 text-white px-5 py-2 font-medium hover:bg-yellow-600 transition-colors duration-200 border-2 border-yellow-500"
                >
                  Learn More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RVOptions;
