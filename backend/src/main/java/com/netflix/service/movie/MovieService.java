package com.netflix.service.movie;

import com.netflix.dto.movie.MovieResponse;

import java.util.List;

public interface MovieService {

    List<MovieResponse> getAllMovies();

    MovieResponse getMovieById(Long id);

    MovieResponse getMovieByTmdbId(Long tmdbId);

    MovieResponse saveMovie(Long tmdbId);

}
