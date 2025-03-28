import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import ReservationPage from "../pages/Reservation/ReservationPage";
import AttractionPage from "../pages/Attractions/AttractionPage";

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
    ],
  },
]);
