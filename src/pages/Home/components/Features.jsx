import React from "react";
import {
  GiPineTree,
  GiWaveCrest,
  GiFishing,
  GiSailboat,
  GiCampfire,
} from "react-icons/gi";
import { FaArrowRight } from "react-icons/fa";

const Features = () => {
  const features = [
    {
      icon: <GiPineTree className="text-yellow-500 text-4xl" />,
      title: "Wooded Retreat",
      description:
        "There are many variations of passes of lorem ipsum available but the majority have suffered alteration in some form.",
    },
    {
      icon: <GiWaveCrest className="text-yellow-500 text-4xl" />,
      title: "Lake Views",
      description:
        "There are many variations of passes of lorem ipsum available but the majority have suffered alteration in some form.",
    },
    {
      icon: <GiFishing className="text-yellow-500 text-4xl" />,
      title: "Fishing Access",
      description:
        "There are many variations of passes of lorem ipsum available but the majority have suffered alteration in some form.",
    },
    {
      icon: <GiSailboat className="text-yellow-500 text-4xl" />,
      title: "Boat Rentals Nearby",
      description:
        "There are many variations of passes of lorem ipsum available but the majority have suffered alteration in some form.",
    },
    {
      icon: <GiCampfire className="text-yellow-500 text-4xl" />,
      title: "Campfire Spots",
      description:
        "There are many variations of passes of lorem ipsum available but the majority have suffered alteration in some form.",
    },
  ];

  return (
    <div className="py-12 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Inspired by RoverPass & Thousand Trails
        </h2>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature Cards */}
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-yellow-50 p-14 flex flex-col items-center text-center"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          ))}

          {/* Explore More Button (in the last grid cell) */}
          <div className="flex items-center justify-center">
            <button className="bg-yellow-500 text-white px-6 py-3  flex items-center gap-2 hover:bg-yellow-600">
              Explore More <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
