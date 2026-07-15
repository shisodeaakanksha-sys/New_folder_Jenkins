package com.netflix.service;

import com.netflix.entity.Favorite;

import java.util.List;

public interface FavoriteService {

    Favorite addFavorite(Long userId, Long movieId);

    List<Favorite> getFavorites(Long userId);

    void removeFavorite(Long userId, Long movieId);
}
