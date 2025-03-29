"use client";
import { useState } from "react";

const RVActivities = () => {
  const activities = [
    {
      title: "Dining Recommendations",
      description:
        "Discover local culinary delights from cozy diners to gourmet restaurants near your RV spot.",
      image:
        "https://images.unsplash.com/photo-1630218838755-3e4677793759?q=80&w=1527&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Elegant outdoor dining setup",
    },
    {
      title: "Boat Rentals",
      description:
        "Experience the water with easy boat rentals for a day of adventure or relaxation.",
      image:
        "https://images.unsplash.com/photo-1697643570883-194066cb8a05?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Boat cruising on calm lake",
    },
    {
      title: "Fishing & Swimming Spots",
      description:
        "Cast a line or take a dip in pristine lakes and rivers perfect for water enthusiasts.",
      image:
        "https://images.unsplash.com/photo-1609859682240-6860cf3d99d5?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Person fishing by serene lake",
    },
    {
      title: "Hiking Trails",
      description:
        "Explore scenic trails through forests and mountains for all skill levels.",
      image:
        "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800&q=80",
      alt: "Hiker on mountain trail",
    },
  ];

  return (
    <div className="">
      <div className="  max-w-7xl mx-auto px-4 py-14">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold mb-1 text-gray-800">
            Crafted for Adventure & Peace
          </h1>
          <h1 className="text-4xl font-serif font-bold text-green-700">
            Tree RV
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 ">
          {activities.map((activity, index) => (
            <div key={index} className="flex flex-col group">
              <div className="mb-3 overflow-hidden  shadow-md transform transition-all duration-300 group-hover:scale-105">
                <img
                  src={activity.image}
                  alt={activity.alt}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <h3 className="font-serif font-bold text-xl my-5 text-gray-800 group-hover:text-green-600 transition-colors duration-300">
                {activity.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {activity.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RVActivities;
