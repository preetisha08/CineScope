import "../styles/CastCard.css";

function CastCard({ actor }) {
  return (
    <div className="cast-card">
      <img
        src={
          actor.profile_path
            ? `https://image.tmdb.org/t/p/w500${actor.profile_path}`
            : "https://via.placeholder.com/300x450"
        }
        alt={actor.name}
      />

      <h4>{actor.name}</h4>

      <p>{actor.character}</p>
    </div>
  );
}

export default CastCard;
