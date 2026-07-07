import { useEffect, useState } from "react";
import {
  getPopularMovies,
  getTrendingMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  getBollywoodMovies,
  getTeluguMovies,
  getTamilMovies,
  getAnimeMovies,
  getKidsMovies,
} from "../api/tmdb";
import { useRecentlyViewed } from "../context/RecentlyViewedContext";
import Hero from "../components/Hero";
import MovieSection from "../components/MovieSection";
import "../styles/Home.css";
import featuredIndianMovies from "../data/featuredIndianMovies";

function Home() {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [upcoming, setUpcoming] = useState([]);

  const [bollywood, setBollywood] = useState([]);
  const [southIndian, setSouthIndian] = useState([]);
  const [anime, setAnime] = useState([]);
  const [kids, setKids] = useState([]);

  const { recentMovies } = useRecentlyViewed();

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const [
          popularData,
          trendingData,
          topRatedData,
          upcomingData,
          bollywoodData,
          teluguData,
          tamilData,
          animeData,
          kidsData,
        ] = await Promise.all([
          getPopularMovies(),
          getTrendingMovies(),
          getTopRatedMovies(),
          getUpcomingMovies(),
          getBollywoodMovies(),
          getTeluguMovies(),
          getTamilMovies(),
          getAnimeMovies(),
          getKidsMovies(),
        ]);

        const southMovies = [
          ...teluguData.results.slice(0, 8),
          ...tamilData.results.slice(0, 8),
        ];

        const uniqueSouthMovies = Array.from(
          new Map(southMovies.map((movie) => [movie.id, movie])).values(),
        );

        setSouthIndian(uniqueSouthMovies);
        setBollywood(bollywoodData.results);
        setAnime(animeData.results);
        setKids(kidsData.results);
        setTopRated(topRatedData.results);
        setUpcoming(upcomingData.results);

        // 🔥 Trending Now (Mixed)
        const mixedTrending = [
          ...trendingData.results.slice(0, 8),
          ...bollywoodData.results.slice(0, 4),
          ...uniqueSouthMovies.slice(0, 4),
          ...animeData.results.slice(0, 4),
        ];

        const uniqueTrending = Array.from(
          new Map(mixedTrending.map((movie) => [movie.id, movie])).values(),
        );

        // 🍿 Popular Picks (Mixed)
        const mixedPopular = [
          ...popularData.results.slice(0, 8),
          ...bollywoodData.results.slice(4, 8),
          ...uniqueSouthMovies.slice(4, 8),
          ...kidsData.results.slice(0, 4),
        ];

        const uniquePopular = Array.from(
          new Map(mixedPopular.map((movie) => [movie.id, movie])).values(),
        );

        setTrending(uniqueTrending);
        setPopular(uniquePopular);
      } catch (error) {
        console.error(error);
      }
    };

    fetchMovies();
  }, []);

  return (
    <div className="home">
      <Hero movies={trending.slice(0, 3)} />

      {recentMovies.length > 0 && (
        <MovieSection title="🕒 Recently Viewed" movies={recentMovies} />
      )}

      <MovieSection title="🔥 Trending Now" movies={trending} />

      <MovieSection title="🍿 Popular Picks" movies={popular} />

      <MovieSection
        title="🇮🇳 Featured Indian Movies"
        movies={featuredIndianMovies}
      />

      <MovieSection title="🎥 South Indian Hits" movies={southIndian} />

      <MovieSection title="🎌 Anime Movies" movies={anime} />

      <MovieSection title="👨‍👩‍👧 Kids & Family" movies={kids} />

      <MovieSection title="⭐ Top Rated Movies" movies={topRated} />

      <MovieSection title="🎬 Upcoming Movies" movies={upcoming} />
    </div>
  );
}

export default Home;
