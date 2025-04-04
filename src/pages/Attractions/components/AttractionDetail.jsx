import React from "react";
import { Link } from "react-router-dom";
import { attractionsData, campsiteData } from "../../../data";

const AttractionDetail = ({ attractionId, campsite }) => {
  // Find the attraction by matching the path's attractionId
  const attraction = attractionsData.find(
    (a) => a.path.split("/").pop() === attractionId
  ) || {
    name: "Attraction Not Found",
    description: "Sorry, we couldn’t find this attraction.",
    image: "https://via.placeholder.com/1200x600?text=Not+Found",
    proximity: "Unknown",
    coordinates: { lat: 0, lng: 0 },
  };

  // Get campsite proximity data for additional context
  const campsiteProximity = campsiteData[0].proximity;

  return (
    <div className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <img
            src={attraction.image}
            alt={attraction.name}
            className="w-full h-96 object-cover  shadow-md"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 mb-6">
          {attraction.name}
        </h1>
        <p className="text-gray-600 mb-6 text-lg">{attraction.description}</p>
        <p className="text-gray-500 mb-4">
          <span className="font-medium">Distance from {campsite.title}:</span>{" "}
          {attraction.proximity}
        </p>
        <p className="text-gray-500 mb-8">
          <span className="font-medium">Coordinates:</span> Lat{" "}
          {attraction.coordinates.lat.toFixed(4)}, Lng{" "}
          {attraction.coordinates.lng.toFixed(4)}
        </p>
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Nearby Points of Interest
          </h2>
          <ul className="list-disc list-inside text-gray-600">
            {campsiteProximity
              .filter((p) => p.name !== attraction.name) // Exclude the current attraction
              .slice(0, 3) // Limit to 3 for brevity
              .map((point, index) => (
                <li key={index}>
                  {point.name} ({point.distance})
                </li>
              ))}
          </ul>
        </div>
        <Link
          to="/attractions"
          className="inline-block bg-yellow-500 text-white px-6 py-3 hover:bg-yellow-600 transition-colors duration-200"
        >
          Back to All Attractions
        </Link>
      </div>
    </div>
  );
};

export default AttractionDetail;
