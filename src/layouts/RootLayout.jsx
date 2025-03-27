import { Helmet } from "react-helmet-async";
import { Outlet } from "react-router-dom";
import Footer from "../components/shared/Footer";
import Navbar from "../components/shared/Navbar";

function RootLayout() {
  return (
    <div className="min-h-screen ">
      {/* Helmet for dynamic meta data */}
      <Navbar />
      <div className="min-h-screen">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default RootLayout;
