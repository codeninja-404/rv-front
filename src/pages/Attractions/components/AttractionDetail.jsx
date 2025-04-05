import { Empty } from "antd";
import React from "react";
import { Link, useParams } from "react-router-dom";
import { useViewAdventureAndPeaceQuery } from "../../../services/api/pages/adventureAndPeaceSlice";

const AttractionDetail = () => {
  const { attractionId } = useParams();
  const { data: attractionDetails } = useViewAdventureAndPeaceQuery({
    id: attractionId,
  });
  const attractionDetailsData = attractionDetails?.payload;

  if (!attractionId || !attractionDetailsData) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <Empty description="No Attraction Found" />
      </div>
    );
  }

  return (
    <div className="py-16 px-4 bg-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* Header Image and Title */}
        <div className="mb-12 border-2 border-gray-300 shadow-lg">
          <img
            src={attractionDetailsData.image}
            alt={attractionDetailsData.title}
            className="w-full h-[500px] object-cover"
          />
          <div className="p-6 bg-white border-t-2 border-yellow-500">
            <h1 className="text-5xl font-serif font-bold text-gray-900 mb-4">
              {attractionDetailsData.title}
            </h1>
            <p className="text-gray-700 text-lg">
              {attractionDetailsData.description}
            </p>
          </div>
        </div>

        {/* Details Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Left Column: Core Details */}
          <div className="bg-white p-6 border-2 border-gray-300 shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-yellow-500 pb-2">
              Attraction Details
            </h2>
            <p className="text-gray-700 mb-3">
              <span className="font-medium text-gray-900">
                Distance from {attractionDetailsData.distanceFrom}:
              </span>{" "}
              {Array.isArray(attractionDetailsData.proximity)
                ? attractionDetailsData.proximity.join(", ")
                : attractionDetailsData.proximity || "Unknown"}
            </p>
            <p className="text-gray-700 mb-3">
              <span className="font-medium text-gray-900">Coordinates:</span>{" "}
              Lat {attractionDetailsData.lat?.toFixed(4) || "N/A"}, Lng{" "}
              {attractionDetailsData.long?.toFixed(4) || "N/A"}
            </p>
            {attractionDetailsData.lat && attractionDetailsData.long && (
              <a
                href={`https://www.google.com/maps?q=${attractionDetailsData.lat},${attractionDetailsData.long}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-500 font-medium hover:underline"
              >
                View on Map
              </a>
            )}
          </div>

          {/* Right Column: Nearby Points */}
          <div className="bg-white p-6 border-2 border-gray-300 shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-yellow-500 pb-2">
              Nearby Points of Interest
            </h2>
            {attractionDetailsData.nearbyPoints?.length > 0 ? (
              <ul className="list-none text-gray-700 space-y-2">
                {attractionDetailsData.nearbyPoints.map((point, index) => (
                  <li key={index} className="flex justify-between">
                    <span>{point.name}</span>
                    <span className="text-gray-600">({point.distance})</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-600">No nearby points available.</p>
            )}
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-white p-6 border-2 border-gray-300 shadow-md mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-yellow-500 pb-2">
            Plan Your Visit
          </h2>
          <p className="text-gray-700 mb-3">
            Located just{" "}
            {Array.isArray(attractionDetailsData.proximity)
              ? attractionDetailsData.proximity[0]
              : attractionDetailsData.proximity || "a short distance"}{" "}
            from {attractionDetailsData.distanceFrom}, this attraction is a
            must-see during your stay. Explore the surrounding area with these
            nearby highlights and make the most of your trip!
          </p>
          <p className="text-gray-600">
            <span className="font-medium text-gray-900">Pro Tip:</span> Check
            local weather and attraction hours before heading out.
          </p>
        </div>

        {/* Back Button */}
        <div className="text-center">
          <Link
            to="/attractions"
            className="inline-block bg-yellow-500 text-white px-8 py-3 font-medium hover:bg-yellow-600 transition-colors duration-200 border-2 border-yellow-500"
          >
            Back to All Attractions
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AttractionDetail;
