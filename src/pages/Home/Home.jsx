import React from "react";
import Hero from "./components/Hero";
import Features from "./components/Features";
import SearchSection from "../../components/shared/SearchSection";
import RVActivities from "./components/RVActivities";
import ReviewSlider from "./components/ReviewSlider";

import LocalAttractionSlider from "./components/LocalAttractionSlider";
import MapSection from "./components/MapSection";
import SubscribeSection from "../../components/shared/SubscribeSection";

const Home = () => {
  return (
    <div>
      <Hero />
      <Features />
      <SearchSection />
      <MapSection />
      <RVActivities />

      <LocalAttractionSlider />
      <SubscribeSection />
    </div>
  );
};

export default Home;
