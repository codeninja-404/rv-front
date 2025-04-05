import { Spin } from "antd";
import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useGetRvCampsitesQuery } from "../../services/api/pages/rvCampsitesSlice";

const RVParkPage = () => {
  const { data: reservation, isError, isLoading } = useGetRvCampsitesQuery();
  const reservationData = reservation?.payload;

  const navigate = useNavigate();

  if (isError) {
    return <Navigate to={"/reservation"} replace />;
  }
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <Spin />
      </div>
    );
  }

  return (
    <div className="py-16 px-4 bg-gray-100 space-y-8">
      {reservationData?.map((rvCampsitesDetailsData) => {
        return (
          <div key={rvCampsitesDetailsData?._id} className="max-w-7xl mx-auto">
            <div className="mb-12 border-2 border-gray-300 shadow-lg">
              <img
                src={rvCampsitesDetailsData?.image}
                alt={rvCampsitesDetailsData?.title}
                className="w-full h-[500px] object-cover"
              />
              <div className="p-6 bg-white border-t-2 border-yellow-500">
                <h1 className="text-5xl font-serif font-bold text-gray-900 mb-4">
                  {rvCampsitesDetailsData?.title}
                </h1>
                <p className="text-gray-700 text-lg">
                  {rvCampsitesDetailsData?.description}
                </p>
              </div>
            </div>

            {/* Details Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 h-fit">
              {/* Left Column: Amenities and Rules */}
              <div className="bg-white p-6 border-2 border-gray-300 shadow-md h-fit">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-yellow-500 pb-2">
                  Amenities & Rules
                </h2>
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Amenities
                    </h3>
                    <ul className="list-none text-gray-700 space-y-1">
                      {rvCampsitesDetailsData?.amenities?.map(
                        (amenity, index) => (
                          <li key={index} className="flex items-center">
                            <span className="w-2 h-2 bg-yellow-500 mr-2 inline-block"></span>
                            {amenity}
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Rules
                    </h3>
                    <ul className="list-none text-gray-700 space-y-1">
                      {rvCampsitesDetailsData?.rules?.map((rule, index) => (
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
                  <span className="font-medium text-gray-900">Price:</span> $
                  {rvCampsitesDetailsData?.price}
                </p>
                <p className="text-gray-700 mb-3">
                  <span className="font-medium text-gray-900">
                    Coordinates:
                  </span>{" "}
                  Lat {rvCampsitesDetailsData?.lat}, Lng{" "}
                  {rvCampsitesDetailsData?.long}
                </p>
                <a
                  href={`https://www.google.com/maps?q=${rvCampsitesDetailsData?.lat},${rvCampsitesDetailsData?.long}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-500 font-medium hover:underline mb-4 block"
                >
                  View on Map
                </a>
                {/* <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Proximity to Attractions
            </h3>
            <ul className="list-none text-gray-700 space-y-2">
              {rvCampsitesDetailsData?.proximity?.map((proxi, index) => (
                <li key={index} className="flex justify-between">
                  <span>{proxi}</span>
                </li>
              ))}
            </ul> */}

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Proximity to Attractions
                  </h3>
                  <ul className="list-none text-gray-700 space-y-1">
                    {rvCampsitesDetailsData?.proximity?.map((proxi, index) => (
                      <li key={index} className="flex items-center">
                        <span className="w-2 h-2 bg-yellow-500 mr-2 inline-block"></span>
                        {proxi}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-white p-6 border-2 border-gray-300 shadow-md mb-12 h-fit">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-yellow-500 pb-2">
                Why Stay Here?
              </h2>
              <p className="text-gray-700 mb-3">
                Enjoy a perfect blend of comfort and adventure at{" "}
                {rvCampsitesDetailsData?.title}. With easy access to nearby
                attractions and top-notch amenities, your RV getaway starts
                here.
              </p>
              <p className="text-gray-600">
                <span className="font-medium text-gray-900">Pro Tip:</span> Book
                early to secure your spot during peak seasons!
              </p>
            </div>

            {/* Book Now Button */}
            <div className="text-center">
              <button
                onClick={() =>
                  navigate(`/checkout/${rvCampsitesDetailsData._id}`)
                }
                className="bg-yellow-500 text-white px-8 py-3 font-medium hover:bg-yellow-600 transition-colors duration-200 border-2 border-yellow-500"
              >
                Book Now
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RVParkPage;
