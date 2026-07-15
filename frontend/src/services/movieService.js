import { movieApi } from "../api/movieApi";

export const movieService = {

    async getMovies() {
        const { data } = await movieApi.getMovies();
        return data;
    },

    async getTopRated() {
        const { data } = await movieApi.getTopRated();
        return data;
    },

    async getLatest() {
        const { data } = await movieApi.getLatest();
        return data;
    },

    async getMovieById(id) {

    const { data } = await movieApi.getMovieDetails(id);

    return data;

    },
};
