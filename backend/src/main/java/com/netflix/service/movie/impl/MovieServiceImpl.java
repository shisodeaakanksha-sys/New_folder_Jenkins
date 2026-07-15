package com.netflix.service.movie.impl;

import com.netflix.dto.movie.MovieResponse;
import com.netflix.entity.Movie;
import com.netflix.repository.MovieRepository;
import com.netflix.service.movie.MovieService;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MovieServiceImpl implements MovieService {

    private final MovieRepository movieRepository;

    @Override
    public List<MovieResponse> getAllMovies() {
	  System.out.println("STEP 1");

    List<Movie> movies = movieRepository.findAll();

    System.out.println("STEP 2: " + movies.size());

    List<MovieResponse> responses = movies.stream()
            .map(movie -> {
                System.out.println("Mapping movie: " + movie.getTitle());
                return mapToResponse(movie);
            })
            .toList();

    System.out.println("STEP 3");

    return responses;
}
        
    @Override
    public MovieResponse getMovieById(Long id) {

        Movie movie = movieRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Movie not found"));

        return mapToResponse(movie);

    }

    @Override
    public MovieResponse getMovieByTmdbId(Long tmdbId) {

        Movie movie = movieRepository.findByTmdbId(tmdbId)
                .orElseThrow(() -> new RuntimeException("Movie not found"));

        return mapToResponse(movie);

    }

    @Override
    public MovieResponse saveMovie(Long tmdbId) {

        throw new UnsupportedOperationException(
                "TMDB integration will be implemented next."
        );

    }

    private MovieResponse mapToResponse(Movie movie) {

        return MovieResponse.builder()
                .id(movie.getId())
                .tmdbId(movie.getTmdbId())
                .title(movie.getTitle())
                .overview(movie.getOverview())
                .posterPath(movie.getPosterPath())
                .backdropPath(movie.getBackdropPath())
                .releaseDate(movie.getReleaseDate())
                .rating(movie.getRating())
                .language(movie.getLanguage())
                .genre(movie.getGenre())
                .runtime(movie.getRuntime())
                .build();

    }
}
