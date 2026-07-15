import MovieRow from "./MovieRow";

const SimilarMovies = ({ movies }) => {
  return (
    <section className="mt-20">
      <MovieRow
        title="Similar Movies"
        movies={movies}
      />
    </section>
  );
};

export default SimilarMovies;
