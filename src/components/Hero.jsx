import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/Hero.css";

function Hero({ movies }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    if (!movies || movies.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === movies.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [movies]);

  if (!movies || movies.length === 0) return null;

  const movie = movies[currentIndex];

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
      }}
    >
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>{movie.title}</h1>

          <p className="rating">⭐ {movie.vote_average?.toFixed(1)}</p>

          <p className="overview">{movie.overview}</p>

          <button onClick={() => navigate(`/movie/${movie.id}`)}>
            View Details
          </button>
        </div>

        <div className="slider-dots">
          {movies.map((_, index) => (
            <span
              key={index}
              className={index === currentIndex ? "active-dot" : ""}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
