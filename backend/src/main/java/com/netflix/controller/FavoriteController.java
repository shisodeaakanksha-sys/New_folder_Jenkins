package com.netflix.controller;

import com.netflix.entity.Favorite;
import com.netflix.service.FavoriteService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/favorites")
@RequiredArgsConstructor
public class FavoriteController {

    private final FavoriteService service;

    @PostMapping("/{userId}/{movieId}")
    public Favorite addFavorite(@PathVariable Long userId,
                                @PathVariable Long movieId) {

        return service.addFavorite(userId, movieId);
    }

    @GetMapping("/{userId}")
    public List<Favorite> getFavorites(@PathVariable Long userId) {

        return service.getFavorites(userId);
    }

    @DeleteMapping("/{userId}/{movieId}")
    public void removeFavorite(@PathVariable Long userId,
                               @PathVariable Long movieId) {

        service.removeFavorite(userId, movieId);
    }
}
