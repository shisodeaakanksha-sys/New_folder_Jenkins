import MainLayout from "../layouts/MainLayout";
import MovieRow from "../components/MovieRow";
import { useWatchlist } from "../hooks/useWatchlist";

const Watchlist = () => {

  const userId = 1;

  const {
    data: watchlist = [],
    isLoading,
    error,
  } = useWatchlist(userId);

  if (isLoading) {
    return (
      <MainLayout>
        <div className="text-center text-white text-2xl mt-20">
          Loading Watchlist...
        </div>
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <div className="text-center text-red-500 text-2xl mt-20">
          Failed to load Watchlist
        </div>
      </MainLayout>
    );
  }

  const movies = watchlist.map((item) => item.movie);

  return (
    <MainLayout>
      <div className="py-12">
        <MovieRow
          title="My Watchlist"
          movies={movies}
        />
      </div>
    </MainLayout>
  );
};

export default Watchlist;
