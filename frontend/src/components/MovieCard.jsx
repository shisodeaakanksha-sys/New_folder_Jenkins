import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {

  const navigate = useNavigate();

  const image = movie.posterPath
    ? `https://image.tmdb.org/t/p/w500${movie.posterPath}`
    : "https://placehold.co/220x330?text=No+Image";

  return (
    <div
      onClick={() => navigate(`/movies/${movie.id}`)}
      className="group min-w-[220px] cursor-pointer transition duration-300 hover:scale-110"
    >
      <img
        src={image}
        alt={movie.title}
        className="rounded-lg w-full h-[330px] object-cover"
      />

      <h3 className="mt-3 text-lg font-semibold">
        {movie.title}
      </h3>

      <p className="text-sm text-gray-400">
        ⭐ {movie.rating}
      </p>
    </div>
  );
};

export default MovieCard;
