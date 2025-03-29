import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
} from "react-icons/fa"; // Importing specific icons from react-icons
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="bg-green-800 text-white py-6 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-6">
        {/* Left Section: Logo and Text */}
        <div className="flex flex-col items-start">
          <div className="w-24 h-24  flex items-center justify-center mb-4">
            <Logo />
          </div>
          <p className="text-sm max-w-xs">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        {/* Middle Section: Social Media Links */}
        <div className="flex flex-col items-start">
          <h3 className="text-lg font-semibold mb-4">SOCIAL MEDIA LINKS</h3>
          <div className="flex flex-col gap-3">
            <a href="#" className="flex items-center gap-2">
              <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                <FaFacebook className="text-black" />
              </div>
              <span>Facebook</span>
            </a>
            <a href="#" className="flex items-center gap-2">
              <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                <FaInstagram className="text-black" />
              </div>
              <span>Instagram</span>
            </a>
          </div>
        </div>

        {/* Right Section: Contact Info */}
        <div className="flex flex-col items-start">
          <h3 className="text-lg font-semibold mb-4">CONTACT INFO</h3>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                <FaPhoneAlt className="text-black" />
              </div>
              <span>5432-123-456</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                <FaMapMarkerAlt className="text-black" />
              </div>
              <span>4th Floor, Tower C Churchgate Plaza, Abuja, 900211</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                <FaEnvelope className="text-black" />
              </div>
              <span>astepabovervpark@gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Copyright */}
      <div className="border-t border-gray-500 mt-6 pt-4 text-center text-sm">
        ALL RIGHTS RESERVED © RV PARK 2025
      </div>
    </footer>
  );
};

export default Footer;
