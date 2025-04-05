import React from "react";
import { useGetLogoAndFaviconQuery } from "../../services/api/settings/logoApiSlice";

const Logo = () => {
  const { data: footerLogo } = useGetLogoAndFaviconQuery();

  return (
    <div className="flex justify-center items-center">
      <img
        src={`${footerLogo?.footerLogo}` || "/rvlog.png"}
        alt={`${footerLogo?.footerLogoPublicId}` || "/rvlog.png"}
        className="w-32 h-32 object-contain"
      />
    </div>
  );
};

export default Logo;
