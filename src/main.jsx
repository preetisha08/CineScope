import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import { WatchlistProvider } from "./context/WatchlistContext";
import { RecentlyViewedProvider } from "./context/RecentlyViewedContext";

import "./index.css";
import router from "./routes";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <WatchlistProvider>
      <RecentlyViewedProvider>
        <RouterProvider router={router} />
      </RecentlyViewedProvider>
    </WatchlistProvider>
  </StrictMode>,
);
