import api from "./axios";

export const movieApi = {

    getMovies: () =>
        api.get("/movies"),

    getTopRated: () =>
        api.get("/movies/top-rated"),

    getLatest: () =>
        api.get("/movies/latest"),

    getMovieDetails: (id) =>
        api.get(`/movies/${id}`),

    searchMovies: (query) =>
        api.get(`/movies/search?title=${query}`)

};
