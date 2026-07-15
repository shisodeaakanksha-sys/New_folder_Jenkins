package com.netflix.service.impl;

import com.netflix.repository.UserRepository;
import com.netflix.repository.MovieRepository;
import com.netflix.entity.Movie;
import com.netflix.entity.User;
import com.netflix.entity.Favorite;
import com.netflix.repository.FavoriteRepository;
import com.netflix.service.FavoriteService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FavoriteServiceImpl implements FavoriteService {

    private final FavoriteRepository repository;
    private final UserRepository userRepository;
    private final MovieRepository movieRepository;
    @Override
    public Favorite addFavorite(Long userId, Long movieId) {

        if (repository.existsByUser_IdAndMovie_Id(userId, movieId)) {
            return null;
        }

        User user = userRepository.findById(userId)
        	.orElseThrow(() -> new RuntimeException("User not found"));

        Movie movie = movieRepository.findById(movieId)
        	.orElseThrow(() -> new RuntimeException("Movie not found"));

        Favorite favorite = Favorite.builder()
        	.user(user)
        	.movie(movie)
                .build();

        return repository.save(favorite);
    }

    @Override
    public List<Favorite> getFavorites(Long userId) {
        return repository.findByUser_Id(userId);
    }

    @Override
    public void removeFavorite(Long userId, Long movieId) {
        repository.deleteByUser_IdAndMovie_Id(userId, movieId);
    }
}
