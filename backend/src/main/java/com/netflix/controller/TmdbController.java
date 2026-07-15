package com.netflix.controller;

import com.netflix.tmdb.TmdbService;
import com.netflix.dto.TmdbResponseDTO;
import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/v1/tmdb")
@RequiredArgsConstructor
public class TmdbController {

    private final TmdbService tmdbService;

    @GetMapping("/popular")
    public TmdbResponseDTO popularMovies() {

        return tmdbService.getPopularMovies();

    }

}
