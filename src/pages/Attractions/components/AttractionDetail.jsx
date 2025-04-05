import { Empty } from "antd";
import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useViewLocalAttractionQuery } from "../../../services/api/pages/localAttractionsSlice";

const AttractionDetail = () => {
  const { attractionId } = useParams();

  const { data: attractionDetails, isError } = useViewLocalAttractionQuery({
    id: attractionId,
  });

  const attractionDetailsData = attractionDetails?.payload;

  if (isError) {
    return <Navigate to={"/attractions"} replace />;
  }
  if (!attractionId) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <Empty />
      </div>
    );
  }

  return (
    <div className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <img
            src={attractionDetailsData?.image}
            alt={attractionDetailsData?.title}
            className="w-full h-96 object-cover  shadow-md"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 mb-6">
          {attractionDetailsData?.title}
        </h1>
        <p className="text-gray-600 mb-6 text-lg">
          {attractionDetailsData?.description}
        </p>
        <p className="text-gray-500 mb-4">
          <span className="font-medium">
            Distance from {attractionDetailsData?.distanceFrom}:
          </span>{" "}
          {attractionDetailsData?.proximity?.map((proximity, index) => (
            <li key={index}>{`${proximity}, `}</li>
          ))}
        </p>
        <p className="text-gray-500 mb-8">
          <span className="font-medium">Coordinates:</span> Lat{" "}
          {attractionDetailsData?.lat}, Lng {attractionDetailsData?.long}
        </p>
        {/* <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Nearby Points of Interest
          </h2>
          <p className="text-gray-700 mb-3">
            Located just{" "}
            {Array.isArray(attractionDetailsData?.proximity)
              ? attractionDetailsData?.proximity[0]
              : attractionDetailsData?.proximity || "a short distance"}{" "}
            from {attractionDetailsData?.distanceFrom}, this attraction is a
            must-see during your stay. Explore the surrounding area with these
            nearby highlights and make the most of your trip!
          </p>
          <p className="text-gray-600">
            <span className="font-medium text-gray-900">Pro Tip:</span> Check
            local weather and attraction hours before heading out.
          </p>
        </div> */}

        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Nearby Points of Interest
          </h2>
          <ul className="list-disc list-inside text-gray-600">
            {attractionDetailsData?.nearbyPoints?.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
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
