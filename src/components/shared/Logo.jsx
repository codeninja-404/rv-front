import React from "react";

const Logo = () => {
  return (
    <div className="flex justify-center items-center">
      <img
        src="/rvlog.png"
        alt="Logo"
        className="w-32 h-32 object-contain" // Tailwind classes
      />
    </div>
  );
};

export default Logo;
