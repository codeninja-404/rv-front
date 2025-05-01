import React from "react";
import { Helmet } from "react-helmet-async";

import SearchSection from "../../components/shared/SearchSection";
import SubscribeSection from "../../components/shared/SubscribeSection";
import Features from "./components/Features";
import Hero from "./components/Hero";
import LocalAttractionSlider from "./components/LocalAttractionSlider";
import RVActivities from "./components/RVActivities";

const Home = ({ campsites }) => {
  return (
    <div>
      <Helmet>
        <title>
          A Step Above RV Park | Peaceful RV Camping in Mountain View, MO
        </title>
        <meta
          name="description"
          content="Stay at A Step Above RV Park in Mountain View, Missouri – spacious sites, full hookups, pet friendly, and peaceful surroundings. Book your RV spot today!"
        />
        <meta
          name="keywords"
          content="RV park Mountain View MO, RV camping, RV spots Missouri, long term RV stay, pet friendly RV park"
        />
        <meta
          property="og:title"
          content="A Step Above RV Park in Mountain View, MO"
        />
        <meta
          property="og:description"
          content="Relax at our quiet, well-maintained RV park in Missouri with all the amenities for a great stay."
        />
        <meta
          property="og:image"
          content="https://astepabovervpark.com/images/og-image.jpg"
        />
        <link rel="canonical" href="https://astepabovervpark.com/" />
        <meta name="robots" content="index,follow" />
      </Helmet>

      <Hero />
      <Features campsites={campsites} />
      <SearchSection />
      <RVActivities campsites={campsites} />
      <LocalAttractionSlider />
      <SubscribeSection />
    </div>
  );
};

export default Home;
