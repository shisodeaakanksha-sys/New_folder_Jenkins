package com.netflix.service.impl;

import com.netflix.entity.Movie;
import com.netflix.entity.User;
import com.netflix.repository.MovieRepository;
import com.netflix.repository.UserRepository;
import com.netflix.entity.Watchlist;
import com.netflix.repository.WatchlistRepository;
import com.netflix.service.WatchlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class WatchlistServiceImpl
        implements WatchlistService {

    private final WatchlistRepository repository;
    private final UserRepository userRepository;
    private final MovieRepository movieRepository;
    @Override
    public Watchlist addMovie(Long userId,
                              Long movieId) {

        if(repository.existsByUser_IdAndMovie_Id(userId,movieId)){
            return null;
        }

        User user = userRepository.findById(userId)
        .orElseThrow(() -> new RuntimeException("User not found"));

Movie movie = movieRepository.findById(movieId)
        .orElseThrow(() -> new RuntimeException("Movie not found"));

Watchlist watchlist = Watchlist.builder()
        .user(user)
        .movie(movie)
        .build();
        return repository.save(watchlist);
    }

    @Override
    public List<Watchlist> getUserWatchlist(Long userId) {
        return repository.findByUser_Id(userId);
    }

    @Override
    public void removeMovie(Long userId,
                            Long movieId) {
        repository.deleteByUser_IdAndMovie_Id(userId,movieId);
    }
}
