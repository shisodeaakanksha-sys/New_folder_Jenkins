import MainLayout from "../layouts/MainLayout";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import MovieRow from "../components/MovieRow";

import {
  useMovies,
  useTopRatedMovies,
  useLatestMovies,
} from "../hooks/useMovies";

const Home = () => {
  const {
    data: movies = [],
    isLoading: loadingMovies,
    error: moviesError,
  } = useMovies();

  const {
    data: topRated = [],
    isLoading: loadingTopRated,
  } = useTopRatedMovies();

  const {
    data: latest = [],
    isLoading: loadingLatest,
  } = useLatestMovies();

  if (loadingMovies || loadingTopRated || loadingLatest) {
    return (
      <MainLayout>
        <div className="text-center text-white text-2xl mt-20">
          Loading movies...
        </div>
      </MainLayout>
    );
  }

  if (moviesError) {
    return (
      <MainLayout>
        <div className="text-center text-red-500 text-2xl mt-20">
          Failed to load movies.
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Hero />

      <SearchBar />

      <MovieRow
        title="All Movies"
        movies={movies}
      />

      <MovieRow
        title="Top Rated"
        movies={topRated}
      />

      <MovieRow
        title="Latest Movies"
        movies={latest}
      />
    </MainLayout>
  );
};

export default Home;
