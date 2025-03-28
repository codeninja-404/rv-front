import React from "react";
import { Input, Button } from "antd";
import {
  FaArrowRight,
  FaPhone,
  FaMapMarkerAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLink,
} from "react-icons/fa";

const { TextArea } = Input;

const ContactForm = () => {
  return (
    <div className="bg-white py-12 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left - Contact Form */}
        <div className="md:col-span-2">
          <p className="text-yellow-500 text-sm font-semibold">
            Contact with us
          </p>
          <h1 className="text-4xl font-bold mt-2 mb-6">Send us a Message</h1>

          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <Input placeholder="Enter Your Name" size="large" />
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <Input type="tel" placeholder="Phone Number" size="large" />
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
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Subject
                </label>
                <Input placeholder="Message Title" size="large" />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <TextArea rows={5} placeholder="Write Message" size="large" />
            </div>

            {/* Send Message Button */}

            <div className=" flex items-center justify-end mt-8">
              <button className="bg-yellow-500 text-white px-8 py-3 flex items-center gap-3  hover:bg-yellow-600 transition-colors duration-300 text-base font-medium">
                Send Message <FaArrowRight />
              </button>
            </div>
          </form>
        </div>

        {/* Right - Contact Info Section */}
        <div className="bg-gray-100 p-6">
          <h3 className="text-2xl font-semibold mb-4">Direct Contact Info</h3>

          {/* Phone */}
          <div className="flex items-center gap-3 mb-4">
            <FaPhone className="text-yellow-500 text-lg" />
            <span className="text-gray-700 text-lg">5432-123-456</span>
          </div>

          {/* Address */}
          <div className="flex items-start gap-3 mb-4">
            <FaMapMarkerAlt className="text-yellow-500 text-lg mt-1" />
            <span className="text-gray-700 text-lg">
              4th Floor, Tower C, Churchgate Plaza, Abuja, 900211
            </span>
          </div>

          {/* Email */}
          <div className="flex items-center gap-3 mb-6">
            <FaEnvelope className="text-yellow-500 text-lg" />
            <span className="text-gray-700 text-lg">
              stepabovervpark@gmail.com
            </span>
          </div>

          {/* Social Media Links */}
          <h3 className="text-2xl font-semibold mb-3">Social Media Links</h3>
          <div className="flex gap-4">
            <a
              href="#"
              className="text-yellow-500 text-2xl hover:text-yellow-600"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="text-yellow-500 text-2xl hover:text-yellow-600"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
