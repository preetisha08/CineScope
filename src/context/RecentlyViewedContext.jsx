import { createContext, useContext, useEffect, useState } from "react";

const RecentlyViewedContext = createContext();

export function RecentlyViewedProvider({ children }) {
  const [recentMovies, setRecentMovies] = useState(() => {
    const savedMovies = localStorage.getItem("cinescope_recent_movies");

    return savedMovies ? JSON.parse(savedMovies) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "cinescope_recent_movies",
      JSON.stringify(recentMovies),
    );
  }, [recentMovies]);

  const addToRecentlyViewed = (movie) => {
    setRecentMovies((prev) => {
      const filteredMovies = prev.filter((item) => item.id !== movie.id);

      return [movie, ...filteredMovies].slice(0, 10);
    });
  };

  return (
    <RecentlyViewedContext.Provider
      value={{
        recentMovies,
        addToRecentlyViewed,
      }}
    >
      {children}
    </RecentlyViewedContext.Provider>
  );
}

export function useRecentlyViewed() {
  return useContext(RecentlyViewedContext);
}
