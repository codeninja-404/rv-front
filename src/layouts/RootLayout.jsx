import { Outlet } from "react-router-dom";
import Footer from "../components/shared/Footer";
import Navbar from "../components/shared/Navbar";
import useScrollToTop from "../hooks/useScrollToTop";

function RootLayout() {
  useScrollToTop();

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="min-h-screen">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default RootLayout;
