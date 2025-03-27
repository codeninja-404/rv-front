import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home";
import ErrorPage from "../pages/ErrorPage/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      // // { path: "/service", element: <Service /> },
      // { path: "/about-us", element: <AboutUs /> },
      // { path: "/contact-us", element: <ContactUs /> },
    ],
  },
]);
