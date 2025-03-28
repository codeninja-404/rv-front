import React from "react";
import ContactForm from "./components/ContactForm";
import SearchSection from "../../components/shared/SearchSection";
import SubscribeSection from "../../components/shared/SubscribeSection";

const ContactPage = () => {
  return (
    <div>
      <SearchSection contact={true} />

      <ContactForm />
      <SubscribeSection />
    </div>
  );
};

export default ContactPage;
