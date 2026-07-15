package com.netflix.controller;

import com.netflix.entity.Watchlist;
import com.netflix.service.WatchlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/watchlist")
@RequiredArgsConstructor
public class WatchlistController {

    private final WatchlistService service;

    @PostMapping("/{userId}/{movieId}")
    public Watchlist addMovie(
            @PathVariable Long userId,
            @PathVariable Long movieId){

        return service.addMovie(userId,movieId);
    }

    @GetMapping("/{userId}")
    public List<Watchlist> getWatchlist(
            @PathVariable Long userId){

        return service.getUserWatchlist(userId);
    }

    @DeleteMapping("/{userId}/{movieId}")
    public void deleteMovie(
            @PathVariable Long userId,
            @PathVariable Long movieId){

        service.removeMovie(userId,movieId);
    }
}
