import React from "react";
import SearchSection from "../../components/shared/SearchSection";
import SubscribeSection from "../../components/shared/SubscribeSection";

import OutdoorActivities from "./components/OutdoorActivities";

const AttractionPage = () => {
  return (
    <div>
      <SearchSection />
      <OutdoorActivities />

      <SubscribeSection />
    </div>
  );
};

export default AttractionPage;
