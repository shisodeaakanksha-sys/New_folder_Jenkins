package com.netflix.service;

import com.netflix.entity.Watchlist;

import java.util.List;

public interface WatchlistService {

    Watchlist addMovie(Long userId,
                       Long movieId);

    List<Watchlist> getUserWatchlist(Long userId);

    void removeMovie(Long userId,
                     Long movieId);
}
