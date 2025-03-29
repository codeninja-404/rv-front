import React from "react";
import SearchSection from "../../components/shared/SearchSection";
import SubscribeSection from "../../components/shared/SubscribeSection";

import OutdoorActivities from "./components/OutdoorActivities";
import MapSection from "../../components/shared/MapSection";

const AttractionPage = () => {
  return (
    <div>
      <SearchSection />
      {/* <MapSection /> */}
      <OutdoorActivities />

      <SubscribeSection />
    </div>
  );
};

export default AttractionPage;
