import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";

import { RouterProvider } from "react-router-dom";

import "./index.css";
import { router } from "./router/router";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      {/* <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}> */}
      {/* <FaviconManager /> */}
      <RouterProvider router={router}></RouterProvider>
      {/* </PersistGate>
      </Provider> */}
    </HelmetProvider>
  </StrictMode>
);
