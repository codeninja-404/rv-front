import React from "react";
import Hero from "./components/Hero";
import Features from "./components/Features";
import SearchSection from "../../components/shared/SearchSection";
import RVActivities from "./components/RVActivities";
import ReviewSlider from "./components/ReviewSlider";
import SubscribeSection from "./components/SubscribeSection";

const Home = () => {
  return (
    <div>
      <Hero />
      <Features />
      <SearchSection />
      <RVActivities />
      <ReviewSlider />
      <SubscribeSection />
    </div>
  );
};

export default Home;
