import React from "react";
import SearchSection from "../../components/shared/SearchSection";
import SubscribeSection from "../../components/shared/SubscribeSection";
import RVOptions from "./components/RVOptions";
import BookingForm from "./components/BookingForm";
import MapSection from "../../components/shared/MapSection";

const ReservationPage = () => {
  return (
    <div>
      <SearchSection />
      <MapSection />
      <RVOptions />
      <BookingForm />
      <SubscribeSection />
    </div>
  );
};

export default ReservationPage;
