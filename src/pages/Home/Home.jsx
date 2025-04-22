// import React from "react";
// import Hero from "./components/Hero";
// import Features from "./components/Features";
// import SearchSection from "../../components/shared/SearchSection";
// import RVActivities from "./components/RVActivities";

// import LocalAttractionSlider from "./components/LocalAttractionSlider";

// import SubscribeSection from "../../components/shared/SubscribeSection";
// import MapSection from "../../components/shared/MapSection";

// const Home = () => {
//   return (
//     <div>
//       <Hero />
//       <Features />
//       <SearchSection />

//       <RVActivities />

//       <LocalAttractionSlider />
//       <SubscribeSection />
//     </div>
//   );
// };

// export default Home;
import React from "react";
import SearchSection from "../../components/shared/SearchSection";
import SubscribeSection from "../../components/shared/SubscribeSection";
import Features from "./components/Features";
import Hero from "./components/Hero";
import LocalAttractionSlider from "./components/LocalAttractionSlider";
import RVActivities from "./components/RVActivities";

const Home = ({ campsites }) => {
  return (
    <div>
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
