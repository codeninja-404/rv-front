import React from "react";
import SearchSection from "../../components/shared/SearchSection";
import SubscribeSection from "../../components/shared/SubscribeSection";
import RVOptions from "./components/RVOptions";
import BookingForm from "./components/BookingForm";
import MapSection from "../../components/shared/MapSection";

const ReservationPage = ({ campsites }) => {
  return (
    <div>
      <SearchSection />
      {/* <MapSection /> */}
      <RVOptions campsites={campsites} />
      <BookingForm />
      <SubscribeSection />
    </div>
  );
};

export default ReservationPage;
