import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import ReservationPage from "../pages/Reservation/ReservationPage";
import AttractionPage from "../pages/Attractions/AttractionPage";
import ContactPage from "../pages/Contact/ContactPage";
import AboutPage from "../pages/About/AboutPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      // // { path: "/service", element: <Service /> },
      { path: "/reservation", element: <ReservationPage /> },
      // // { path: "/service", element: <Service /> },
      { path: "/attraction", element: <AttractionPage /> },
      { path: "/contact", element: <ContactPage /> },
      { path: "/about", element: <AboutPage /> },
    ],
  },
]);
