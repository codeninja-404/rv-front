import React from "react";
import { Input, Select, DatePicker, Button } from "antd";
import { FaArrowRight } from "react-icons/fa";

const { Option } = Select;

const BookingForm = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center  bg-white py-5">
      {/* Left Image Section */}
      <div className="w-full md:w-1/2">
        <img
          src="https://images.unsplash.com/photo-1524494860062-9442631ee30e?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Booking"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Form Section */}
      <div className="w-full md:w-1/2 p-10">
        <div className="text-green-600 text-sm font-semibold">Booking Now</div>
        <h1 className="text-4xl font-bold mt-2">
          Book Your Wilderness Retreat Instantly!
        </h1>

        <form className="mt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <Input
                placeholder="Enter Your Name"
                size="large"
                className="h-12"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <Input
                type="email"
                placeholder="Enter Your Email"
                size="large"
                className="h-12"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <Input
                type="tel"
                placeholder="Enter Your Phone Number"
                size="large"
                className="h-12"
              />
            </div>

            {/* Selected Spot */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Selected Spot
              </label>
              <Select placeholder="Select Spot" size="large" className="w-full">
                <Option value="lakeside">Lakeside Cabin</Option>
                <Option value="forest">Forest Retreat</Option>
                <Option value="mountain">Mountain View</Option>
              </Select>
            </div>

            {/* Check-in */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Check-in
              </label>
              <DatePicker className="w-full" size="large" format="DD/MM/YYYY" />
            </div>

            {/* Check-out */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Check-out
              </label>
              <DatePicker className="w-full" size="large" format="DD/MM/YYYY" />
            </div>
          </div>

          {/* Payment Options */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Payment Options
            </label>
            <Select
              placeholder="Stripe / PayPal"
              size="large"
              className="w-full"
            >
              <Option value="stripe">Stripe</Option>
              <Option value="paypal">PayPal</Option>
              <Option value="credit-card">Credit Card</Option>
              <Option value="bank-transfer">Bank Transfer</Option>
            </Select>
          </div>

          {/* Confirm Reservation Button */}

          <div className=" flex items-center justify-end mt-8">
            <button className="bg-yellow-500 text-white px-8 py-3 flex items-center gap-3  hover:bg-yellow-600 transition-colors duration-300 text-base font-medium">
              Confirm Reservation <FaArrowRight />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
