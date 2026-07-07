import { createBrowserRouter } from "react-router-dom";

import AppLayout from "./layouts/AppLayout";

import Home from "./pages/Home";
import Discover from "./pages/Discover";
import MovieDetails from "./pages/MovieDetails";
import SearchResults from "./pages/SearchResults";
import Watchlist from "./pages/Watchlist";
import ErrorPage from "./pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,

    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "discover",
        element: <Discover />,
      },
      {
        path: "movie/:id",
        element: <MovieDetails />,
      },
      {
        path: "search",
        element: <SearchResults />,
      },
      {
        path: "watchlist",
        element: <Watchlist />,
      },
    ],
  },
]);

export default router;
