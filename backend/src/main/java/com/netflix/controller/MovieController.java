package com.netflix.controller;

import java.util.Random;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import com.netflix.entity.Movie;
import com.netflix.repository.MovieRepository;

import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/v1/movies")
public class MovieController {


    private final MovieRepository movieRepository;


    public MovieController(MovieRepository movieRepository) {
        this.movieRepository = movieRepository;
    }


    @GetMapping
    public List<Movie> getAllMovies() {

        return movieRepository.findAll();

    }


    @GetMapping("/{id}")
    public Movie getMovieById(@PathVariable Long id) {

        return movieRepository
                .findById(id)
                .orElseThrow(
                        () -> new RuntimeException("Movie not found")
                );

    }

    @GetMapping("/search")
    public List<Movie> searchMovies(
        @RequestParam String title) {

      return movieRepository.findByTitleContainingIgnoreCase(title);

	}

    @GetMapping("/genre/{genre}")
    public List<Movie> getMoviesByGenre(
        @PathVariable String genre) {

     return movieRepository.findByGenreContainingIgnoreCase(genre);

	
	}

     @GetMapping("/language/{language}")
     public List<Movie> getMoviesByLanguage(
        @PathVariable String language) {

       return movieRepository.findByLanguage(language);

}
     @GetMapping("/top-rated")
     public List<Movie> getTopRatedMovies() {

      return movieRepository.findTop10ByOrderByRatingDesc();

}

     @GetMapping("/latest")
     public List<Movie> getLatestMovies() {

      return movieRepository.findTop10ByOrderByReleaseDateDesc();

}

     @GetMapping("/count")
     public long getMovieCount() {

      return movieRepository.count();

}

     @GetMapping("/page")
     public Page<Movie> getMoviesByPage(

        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size

) {

    return movieRepository.findAll(PageRequest.of(page, size));

}

    @GetMapping("/random")
    public Movie randomMovie() {

    List<Movie> movies = movieRepository.findAll();

    Random random = new Random();

    return movies.get(random.nextInt(movies.size()));

}

    @GetMapping("/longest")
    public List<Movie> longestMovies() {

    return movieRepository.findTop10ByOrderByRuntimeDesc();

}
}
