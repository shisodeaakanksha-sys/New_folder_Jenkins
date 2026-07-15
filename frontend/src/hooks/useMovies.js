import { useQuery } from "@tanstack/react-query";
import { movieService } from "../services/movieService";

export function useMovies() {

    return useQuery({
        queryKey: ["movies"],
        queryFn: movieService.getMovies
    });

}

export function useTopRatedMovies() {

    return useQuery({
        queryKey: ["top-rated"],
        queryFn: movieService.getTopRated
    });

}

export function useLatestMovies() {

    return useQuery({
        queryKey: ["latest"],
        queryFn: movieService.getLatest
    });
}
export function useMovie(id) {

    return useQuery({

        queryKey: ["movie", id],

        queryFn: () => movieService.getMovieById(id),

        enabled: !!id,

    });

}

