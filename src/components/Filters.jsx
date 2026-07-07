import "../styles/Filters.css";

function Filters({
  genres,
  selectedGenre,
  setSelectedGenre,
  selectedRating,
  setSelectedRating,
  selectedYear,
  setSelectedYear,
  sortBy,
  setSortBy,
}) {
  return (
    <div className="filters">
      <select
        value={selectedGenre}
        onChange={(e) => setSelectedGenre(e.target.value)}
      >
        <option value="">All Genres</option>

        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>

      <select
        value={selectedRating}
        onChange={(e) => setSelectedRating(e.target.value)}
      >
        <option value="">Any Rating</option>
        <option value="9">9+</option>
        <option value="8">8+</option>
        <option value="7">7+</option>
        <option value="6">6+</option>
      </select>

      <input
        type="number"
        placeholder="Release Year"
        value={selectedYear}
        onChange={(e) => setSelectedYear(e.target.value)}
      />

      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="popularity.desc">Popularity</option>
        <option value="vote_average.desc">Rating</option>
        <option value="primary_release_date.desc">Latest</option>
      </select>
    </div>
  );
}

export default Filters;
