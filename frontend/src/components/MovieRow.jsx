import MovieCard from "./MovieCard";

const MovieRow = ({ title, movies }) => {
  return (
    <section className="mt-14">
      <h2 className="mb-6 text-3xl font-bold">
        {title}
      </h2>

      <div className="flex gap-6 overflow-x-auto pb-4">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}
      </div>
    </section>
  );
};

export default MovieRow;
