import React from "react";
import { Input, Select } from "antd";
import { FaMapMarkerAlt, FaCalendarAlt, FaArrowRight } from "react-icons/fa";

const { Option } = Select;

const SearchSection = () => {
  return (
    <div
      className="relative w-full h-[400px] bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: 'url("searchimg.png")', // Replace with your image URL
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black opacity-40"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4">
        {/* Heading */}
        <h2 className="text-2xl md:text-4xl font-bold mb-6 md:mb-8">
          Inspired by RoverPass & Firefly Reservations
        </h2>

        {/* Search Bar */}
        <div className="flex flex-col md:flex-row items-center gap-3 max-w-5xl mx-auto">
          {/* Search Input */}
          <Input
            placeholder="Where do you want to go?"
            className="w-full h-12 rounded text-black"
            style={{ padding: "0 16px" }}
          />

          {/* Dropdown 1: Map */}
          <Select
            defaultValue="Lakeside Haven"
            className="w-full"
            suffixIcon={<FaMapMarkerAlt className="text-gray-500" />}
            dropdownStyle={{ minWidth: "200px" }}
            style={{ height: "48px" }} // Increase height to match h-12 (48px)
            popupClassName="sharp-dropdown" // For dropdown menu styling
            getPopupContainer={(trigger) => trigger.parentNode} // Ensure dropdown renders in the correct position
          >
            <Option value="Lakeside Haven">Lakeside Haven</Option>
          </Select>

          {/* Dropdown 2: Calendar */}
          <Select
            defaultValue="Pine Retreat"
            className="w-full"
            suffixIcon={<FaCalendarAlt className="text-gray-500" />}
            dropdownStyle={{ minWidth: "200px" }}
            style={{ height: "48px" }} // Increase height to match h-12 (48px)
            popupClassName="sharp-dropdown" // For dropdown menu styling
            getPopupContainer={(trigger) => trigger.parentNode} // Ensure dropdown renders in the correct position
          >
            <Option value="Pine Retreat">Pine Retreat</Option>
          </Select>

          {/* Book Your Spot Button */}
          <button className="w-full bg-yellow-500 text-white px-6 py-3 flex items-center justify-center gap-2 hover:bg-yellow-600 h-12">
            Book Your Spot <FaArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchSection;
