import toast from "react-hot-toast";
import { useAddToWatchlist } from "../hooks/useWatchlist";
import { useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { useMovie } from "../hooks/useMovies";
import MovieHero from "../components/MovieHero";
import MovieInfo from "../components/MovieInfo";
import CastList from "../components/CastList";
import SimilarMovies from "../components/SimilarMovies";

 
const MovieDetails = () => {

    const { id } = useParams();
    const userId = 1;

    const addToWatchlist = useAddToWatchlist(userId);

    const {
        data: movie,
        isLoading,
        error,
    } = useMovie(id);

    if (isLoading) {
        return (
            <MainLayout>
                <div className="text-white text-center mt-20 text-2xl">
                    Loading movie...
                </div>
            </MainLayout>
        );
    }

    if (error) {
        return (
            <MainLayout>
                <div className="text-red-500 text-center mt-20 text-2xl">
                    Failed to load movie.
                </div>
            </MainLayout>
        );
    }
	
	const handleWatchlist = async () => {
  try {
    await addToWatchlist.mutateAsync(movie.id);

    toast.success("Added to Watchlist");
  } catch (error) {
    toast.error("Failed to add movie");
  }
};
    return (
        <MainLayout>
            <div className="max-w-7xl mx-auto px-6 py-10">

                <div className="grid md:grid-cols-3 gap-10">

                    <img
                        src={`https://image.tmdb.org/t/p/w500${movie.posterPath}`}
                        alt={movie.title}
                        className="rounded-xl"
                    />

                    <div className="md:col-span-2">

                        <h1 className="text-5xl font-bold mb-5">
                            {movie.title}
                        </h1>

                        <p className="text-gray-300 mb-6">
                            {movie.overview}
                        </p>

                        <div className="space-y-3 text-lg">

                            <p>
                                ⭐ Rating: {movie.rating}
                            </p>

                            <p>
                                🎬 Genre: {movie.genre}
                            </p>

                            <p>
                                🌍 Language: {movie.language}
                            </p>

                            <p>
                                📅 Release Date: {movie.releaseDate}
                            </p>

                            <p>
                                ⏱ Runtime: {movie.runtime} min
                            </p>
			    
			    <button
  onClick={handleWatchlist}
  className="mt-6 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold"
>
  + Add to Watchlist
</button>
                        </div>

                    </div>

                </div>

            </div>
        </MainLayout>
    );
};

export default MovieDetails;
