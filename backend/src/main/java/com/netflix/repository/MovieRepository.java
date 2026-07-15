package com.netflix.repository;

import com.netflix.entity.Movie;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MovieRepository extends JpaRepository<Movie, Long> {

    Optional<Movie> findByTmdbId(Long tmdbId);

    List<Movie> findByTitleContainingIgnoreCase(String title);

    List<Movie> findByGenreContainingIgnoreCase(String genre);

    List<Movie> findByLanguage(String language);

    List<Movie> findTop10ByOrderByRatingDesc();

    List<Movie> findTop10ByOrderByReleaseDateDesc();

    List<Movie> findTop10ByOrderByRuntimeDesc();
}
