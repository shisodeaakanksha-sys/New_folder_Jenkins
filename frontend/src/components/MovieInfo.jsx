import RatingBadge from "./RatingBadge";
import GenreBadge from "./GenreBadge";

const MovieInfo = ({ movie }) => {
  return (
    <div className="mt-10 grid gap-10 md:grid-cols-3">
      <img
        src={movie.poster}
        alt={movie.title}
        className="rounded-xl shadow-lg"
      />

      <div className="md:col-span-2">
        <h1 className="text-5xl font-bold">
          {movie.title}
        </h1>

        <div className="mt-5 flex flex-wrap gap-4">
          <RatingBadge rating={movie.rating} />

          {movie.genres.map((genre) => (
            <GenreBadge
              key={genre}
              genre={genre}
            />
          ))}
        </div>

        <p className="mt-8 text-lg leading-8 text-gray-300">
          {movie.overview}
        </p>

        <div className="mt-8 flex gap-5">
          <button className="rounded bg-red-600 px-6 py-3 font-semibold hover:bg-red-700">
            ▶ Play
          </button>

          <button className="rounded border border-white px-6 py-3">
            ❤️ Favorite
          </button>

          <button className="rounded border border-white px-6 py-3">
            ➕ Watchlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieInfo;
