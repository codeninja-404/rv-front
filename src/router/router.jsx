// import { createBrowserRouter } from "react-router-dom";
// import RootLayout from "../layouts/RootLayout";
// import Home from "../pages/Home/Home";
// import ErrorPage from "../pages/ErrorPage/ErrorPage";
// import ReservationPage from "../pages/Reservation/ReservationPage";
// import AttractionPage from "../pages/Attractions/AttractionPage";
// import ContactPage from "../pages/Contact/ContactPage";
// import AboutPage from "../pages/About/AboutPage";

// export const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <RootLayout />,
//     errorElement: <ErrorPage />,
//     children: [
//       { index: true, element: <Home /> },
//       // // { path: "/service", element: <Service /> },
//       { path: "/reservation", element: <ReservationPage /> },
//       // // { path: "/service", element: <Service /> },
//       { path: "/attraction", element: <AttractionPage /> },
//       { path: "/contact", element: <ContactPage /> },
//       { path: "/about", element: <AboutPage /> },

//     ],
//   },
// ]);

import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import ReservationPage from "../pages/Reservation/ReservationPage";
import AttractionPage from "../pages/Attractions/AttractionPage";
import ContactPage from "../pages/Contact/ContactPage";
import AboutPage from "../pages/About/AboutPage";
import RVDetails from "../pages/RVdetails/RVDetails";
import RVCheckout from "../pages/RVcheckout/RVCheckout";

const campsites = [
  {
    id: 1,
    title: "Serene Lakefront Escape",
    description:
      "Wake up to breathtaking lake views and enjoy peaceful mornings surrounded by nature.",
    price: "$55 / per night",
    image:
      "https://images.unsplash.com/photo-1525811902-f2342640856e?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    amenities: [
      "Lake access",
      "Fire pit",
      "Picnic table",
      "Water hookup",
      "Electric hookup",
    ],
    rules: ["No pets", "Quiet hours 10PM-7AM", "Max 6 people", "No smoking"],
    location: "Lake Harmony, PA",
  },
  {
    id: 2,
    title: "Woodland Retreat",
    description:
      "Nestled in a lush forest, this campsite offers the perfect balance of seclusion and adventure.",
    price: "$60 / per night",
    image:
      "https://images.unsplash.com/photo-1526779259212-939e64788e3c?auto=format&fit=crop&w=800&q=80",
    amenities: ["Hiking trails", "Fire pit", "Picnic table", "Shaded sites"],
    rules: ["No loud music", "Quiet hours 11PM-6AM", "Max 6 people"],
    location: "Forest Hills, TN",
  },
  {
    id: 3,
    title: "Riverside Bliss",
    description:
      "Set up camp along the gentle river and unwind to the soothing sounds of flowing water.",
    price: "$50 / per night",
    image:
      "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=800&q=80",
    amenities: ["River access", "Fire pit", "Picnic table", "Fishing spot"],
    rules: ["No pets", "Quiet hours 10PM-7AM", "Max 4 people"],
    location: "River Bend, CO",
  },
  {
    id: 4,
    title: "Mountain View Hideaway",
    description:
      "Enjoy panoramic mountain views and crisp fresh air, perfect for nature lovers.",
    price: "$65 / per night",
    image:
      "https://images.unsplash.com/photo-1628463560285-9defe937c970?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    amenities: ["Mountain views", "Fire pit", "Picnic table", "Hiking nearby"],
    rules: ["No smoking", "Quiet hours 10PM-7AM", "Max 6 people"],
    location: "Rocky Peak, MT",
  },
];

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home campsites={campsites} /> },
      {
        path: "/reservation",
        element: <ReservationPage campsites={campsites} />,
      },
      { path: "/attraction", element: <AttractionPage /> },
      { path: "/contact", element: <ContactPage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/details/:id", element: <RVDetails campsites={campsites} /> },
      { path: "/checkout/:id", element: <RVCheckout campsites={campsites} /> },
    ],
  },
]);
